import type { EventApplicationField } from "./schema";
import type { WeaknessCard } from "./weakness-card";

/**
 * POST /api/event-applications 의 응답 계약. 서버 핸들러와 클라이언트 폼이 함께 사용한다.
 */

export type ApplicationSuccessResponse = {
  data: {
    applicationId: string;
    nickname: string;
    appliedAt: string; // ISO 8601
    card: WeaknessCard;
  };
};

export type ApiErrorCode =
  | "UNSUPPORTED_MEDIA_TYPE"
  | "PAYLOAD_TOO_LARGE"
  | "INVALID_JSON"
  | "VALIDATION_ERROR"
  | "ALREADY_APPLIED"
  | "INTERNAL_ERROR";

export type ApiErrorResponse = {
  error: {
    code: ApiErrorCode;
    message: string;
    /** VALIDATION_ERROR일 때만: 필드별 첫 번째 에러 메시지 */
    fields?: Partial<Record<EventApplicationField, string>>;
  };
};
