import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type {
  ApiErrorResponse,
  ApplicationSuccessResponse,
} from "@/lib/event-application/api-types";

import { MAX_BODY_BYTES, createEventApplicationHandler } from "./handler";
import {
  type ApplicationRepository,
  InMemoryApplicationRepository,
} from "./repository";

const URL = "http://localhost/api/event-applications";
const FIXED_NOW = new Date("2026-12-02T09:00:00.000Z");

const validBody = {
  nickname: "비문학도전러",
  email: "student@example.com",
  area: "science",
  questionType: "inference",
  agreedToPrivacy: true,
};

function jsonRequest(body: unknown, init: RequestInit = {}): Request {
  return new Request(URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: typeof body === "string" ? body : JSON.stringify(body),
    ...init,
  });
}

async function readError(response: Response) {
  return (await response.json()) as ApiErrorResponse;
}

describe("POST /api/event-applications", () => {
  let repository: InMemoryApplicationRepository;
  let POST: (request: Request) => Promise<Response>;

  beforeEach(() => {
    repository = new InMemoryApplicationRepository();
    POST = createEventApplicationHandler({
      repository,
      now: () => FIXED_NOW,
      generateId: () => "app_test_1",
    });
  });

  describe("성공", () => {
    it("유효한 신청이면 201과 약점 카드를 반환한다", async () => {
      const response = await POST(jsonRequest(validBody));

      expect(response.status).toBe(201);
      const { data } = (await response.json()) as ApplicationSuccessResponse;
      expect(data).toMatchObject({
        applicationId: "app_test_1",
        nickname: "비문학도전러",
        appliedAt: FIXED_NOW.toISOString(),
        card: {
          area: { value: "science", label: "과학·기술" },
          questionType: { value: "inference", label: "추론" },
        },
      });
      expect(data.card.title).toBeTruthy();
      expect(data.card.tips.length).toBeGreaterThan(0);
      expect(repository.size).toBe(1);
    });

    it("닉네임·이메일의 앞뒤 공백을 제거하고 이메일을 소문자로 정규화한다", async () => {
      const response = await POST(
        jsonRequest({ ...validBody, nickname: "  비문학러  ", email: "  Student@Example.COM " }),
      );

      expect(response.status).toBe(201);
      const { data } = (await response.json()) as ApplicationSuccessResponse;
      expect(data.nickname).toBe("비문학러");
    });

    it("Content-Type에 charset이 붙어 있어도 처리한다", async () => {
      const response = await POST(
        jsonRequest(validBody, {
          headers: { "Content-Type": "application/json; charset=utf-8" },
        }),
      );

      expect(response.status).toBe(201);
    });

    it("정의되지 않은 필드는 무시한다", async () => {
      const response = await POST(jsonRequest({ ...validBody, isAdmin: true }));

      expect(response.status).toBe(201);
    });
  });

  describe("중복 신청", () => {
    it("같은 이메일로 다시 신청하면 409를 반환한다", async () => {
      await POST(jsonRequest(validBody));
      const response = await POST(jsonRequest({ ...validBody, nickname: "다른닉네임" }));

      expect(response.status).toBe(409);
      const { error } = await readError(response);
      expect(error.code).toBe("ALREADY_APPLIED");
      expect(error.fields?.email).toBeDefined();
      expect(repository.size).toBe(1);
    });

    it("대소문자·공백만 다른 이메일도 중복으로 처리한다", async () => {
      await POST(jsonRequest(validBody));
      const response = await POST(jsonRequest({ ...validBody, email: " STUDENT@example.com" }));

      expect(response.status).toBe(409);
    });
  });

  describe("입력 검증 (422)", () => {
    it("빈 객체면 모든 필수 필드의 에러를 반환한다", async () => {
      const response = await POST(jsonRequest({}));

      expect(response.status).toBe(422);
      const { error } = await readError(response);
      expect(error.code).toBe("VALIDATION_ERROR");
      expect(Object.keys(error.fields ?? {}).sort()).toEqual(
        ["agreedToPrivacy", "area", "email", "nickname", "questionType"].sort(),
      );
    });

    it.each([
      ["공백만 입력", "   ", "닉네임을 입력해주세요."],
      ["1자", "가", "닉네임은 2~12자로 입력해주세요."],
      ["13자", "가".repeat(13), "닉네임은 2~12자로 입력해주세요."],
      ["특수문자 포함", "비문학!!", "닉네임은 한글, 영문, 숫자만 사용할 수 있어요."],
      ["중간 공백 포함", "비문 학러", "닉네임은 한글, 영문, 숫자만 사용할 수 있어요."],
      ["문자열이 아님", 1234, "닉네임을 입력해주세요."],
    ])("닉네임: %s", async (_, nickname, message) => {
      const response = await POST(jsonRequest({ ...validBody, nickname }));

      expect(response.status).toBe(422);
      const { error } = await readError(response);
      expect(error.fields).toEqual({ nickname: message });
    });

    it.each([["2자", "가나"], ["12자", "가".repeat(12)], ["영문·숫자", "reader01"]])(
      "닉네임 경계값 통과: %s",
      async (_, nickname) => {
        const response = await POST(jsonRequest({ ...validBody, nickname }));
        expect(response.status).toBe(201);
      },
    );

    it.each([
      ["빈 문자열", "", "이메일을 입력해주세요."],
      ["@ 없음", "student.example.com", "이메일 형식을 확인해주세요."],
      ["도메인 없음", "student@", "이메일 형식을 확인해주세요."],
      ["너무 김", `${"a".repeat(250)}@example.com`, "이메일이 너무 길어요."],
    ])("이메일: %s", async (_, email, message) => {
      const response = await POST(jsonRequest({ ...validBody, email }));

      expect(response.status).toBe(422);
      const { error } = await readError(response);
      expect(error.fields).toEqual({ email: message });
    });

    it("정의되지 않은 영역·문항 유형이면 거부한다", async () => {
      const response = await POST(
        jsonRequest({ ...validBody, area: "math", questionType: "grammar" }),
      );

      expect(response.status).toBe(422);
      const { error } = await readError(response);
      expect(error.fields).toEqual({
        area: "자주 틀리는 영역을 선택해주세요.",
        questionType: "자주 틀리는 문항 유형을 선택해주세요.",
      });
    });

    it.each([false, "true", 1])("개인정보 동의가 true가 아니면 거부한다: %s", async (agreed) => {
      const response = await POST(jsonRequest({ ...validBody, agreedToPrivacy: agreed }));

      expect(response.status).toBe(422);
      const { error } = await readError(response);
      expect(error.fields).toEqual({ agreedToPrivacy: "개인정보 수집·이용에 동의해주세요." });
    });

    it.each([["배열", [validBody]], ["null", null], ["문자열", "hello"]])(
      "본문이 객체가 아니면 거부한다: %s",
      async (_, body) => {
        const response = await POST(jsonRequest(JSON.stringify(body)));

        expect(response.status).toBe(422);
        expect((await readError(response)).error.code).toBe("VALIDATION_ERROR");
      },
    );

    it("검증에 실패하면 저장하지 않는다", async () => {
      await POST(jsonRequest({ ...validBody, email: "invalid" }));

      expect(repository.size).toBe(0);
    });
  });

  describe("요청 형식 오류", () => {
    it("JSON이 아닌 Content-Type이면 415를 반환한다", async () => {
      const response = await POST(
        new Request(URL, {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: "nickname=test",
        }),
      );

      expect(response.status).toBe(415);
      expect((await readError(response)).error.code).toBe("UNSUPPORTED_MEDIA_TYPE");
    });

    it("Content-Type이 없으면 415를 반환한다", async () => {
      const response = await POST(
        new Request(URL, { method: "POST", body: JSON.stringify(validBody) }),
      );

      expect(response.status).toBe(415);
    });

    it("깨진 JSON이면 400을 반환한다", async () => {
      const response = await POST(jsonRequest('{"nickname": "비문학러",'));

      expect(response.status).toBe(400);
      expect((await readError(response)).error.code).toBe("INVALID_JSON");
    });

    it("빈 본문이면 400을 반환한다", async () => {
      const response = await POST(jsonRequest(""));

      expect(response.status).toBe(400);
    });

    it(`본문이 ${MAX_BODY_BYTES}바이트를 넘으면 413을 반환한다`, async () => {
      const response = await POST(
        jsonRequest({ ...validBody, padding: "x".repeat(MAX_BODY_BYTES) }),
      );

      expect(response.status).toBe(413);
      expect((await readError(response)).error.code).toBe("PAYLOAD_TOO_LARGE");
    });
  });

  describe("서버 오류", () => {
    beforeEach(() => {
      vi.spyOn(console, "error").mockImplementation(() => {});
    });

    afterEach(() => {
      vi.restoreAllMocks();
    });

    it("저장소에서 예외가 나면 내부 정보 없이 500을 반환한다", async () => {
      const failingRepository: ApplicationRepository = {
        save: () => Promise.reject(new Error("connection refused: 10.0.0.1")),
      };
      const handler = createEventApplicationHandler({ repository: failingRepository });

      const response = await handler(jsonRequest(validBody));

      expect(response.status).toBe(500);
      const body = await readError(response);
      expect(body.error.code).toBe("INTERNAL_ERROR");
      expect(JSON.stringify(body)).not.toContain("10.0.0.1");
      expect(console.error).toHaveBeenCalled();
    });
  });
});
