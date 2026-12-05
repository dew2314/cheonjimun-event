import type {
  ApiErrorCode,
  ApiErrorResponse,
  ApplicationSuccessResponse,
} from "@/lib/event-application/api-types";
import {
  type FieldErrors,
  eventApplicationSchema,
  toFieldErrors,
} from "@/lib/event-application/schema";
import { createWeaknessCard } from "@/lib/event-application/weakness-card";

import type { ApplicationRepository } from "./repository";

/** 신청 폼 본문은 수백 바이트 수준이라 넉넉하게 잡은 상한 */
export const MAX_BODY_BYTES = 4 * 1024;

const ALREADY_APPLIED_MESSAGE = "이미 신청한 이메일이에요.";

type Dependencies = {
  repository: ApplicationRepository;
  now?: () => Date;
  generateId?: () => string;
};

/**
 * POST /api/event-applications 핸들러를 만든다.
 * 저장소·시계·ID 생성기를 주입받아 테스트에서 결과를 고정할 수 있게 한다.
 */
export function createEventApplicationHandler({
  repository,
  now = () => new Date(),
  generateId = () => crypto.randomUUID(),
}: Dependencies) {
  return async function POST(request: Request): Promise<Response> {
    try {
      if (!isJsonRequest(request)) {
        return errorResponse(415, "UNSUPPORTED_MEDIA_TYPE", "JSON 형식으로 요청해주세요.");
      }

      const body = await readBody(request);
      if (body === null) {
        return errorResponse(413, "PAYLOAD_TOO_LARGE", "요청 본문이 너무 커요.");
      }

      let json: unknown;
      try {
        json = JSON.parse(body);
      } catch {
        return errorResponse(400, "INVALID_JSON", "요청 본문을 JSON으로 읽을 수 없어요.");
      }

      const parsed = eventApplicationSchema.safeParse(json);
      if (!parsed.success) {
        return errorResponse(
          422,
          "VALIDATION_ERROR",
          "입력값을 다시 확인해주세요.",
          toFieldErrors(parsed.error),
        );
      }

      const application = parsed.data;
      const id = generateId();
      const appliedAt = now();

      const saved = await repository.save({ ...application, id, appliedAt });
      if (!saved.ok) {
        return errorResponse(409, "ALREADY_APPLIED", ALREADY_APPLIED_MESSAGE, {
          email: ALREADY_APPLIED_MESSAGE,
        });
      }

      const response: ApplicationSuccessResponse = {
        data: {
          applicationId: id,
          nickname: application.nickname,
          appliedAt: appliedAt.toISOString(),
          card: createWeaknessCard(application.area, application.questionType),
        },
      };
      return Response.json(response, { status: 201 });
    } catch (error) {
      // 예상하지 못한 오류는 내부 정보를 노출하지 않고 서버 로그로만 남긴다.
      console.error("[event-application] unexpected error", error);
      return errorResponse(
        500,
        "INTERNAL_ERROR",
        "일시적인 오류가 발생했어요. 잠시 후 다시 시도해주세요.",
      );
    }
  };
}

function isJsonRequest(request: Request): boolean {
  const mediaType = request.headers.get("content-type")?.split(";")[0]?.trim().toLowerCase();
  return mediaType === "application/json";
}

/** 본문을 문자열로 읽는다. 상한을 넘으면 null을 반환한다. */
async function readBody(request: Request): Promise<string | null> {
  const declared = Number(request.headers.get("content-length"));
  if (Number.isFinite(declared) && declared > MAX_BODY_BYTES) return null;

  const text = await request.text();
  if (new TextEncoder().encode(text).byteLength > MAX_BODY_BYTES) return null;
  return text;
}

function errorResponse(
  status: number,
  code: ApiErrorCode,
  message: string,
  fields?: FieldErrors,
): Response {
  const body: ApiErrorResponse = { error: { code, message, ...(fields && { fields }) } };
  return Response.json(body, { status });
}
