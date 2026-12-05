import type { FieldErrors } from "./schema";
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
    /** VALIDATION_ERROR·ALREADY_APPLIED일 때: 필드별 에러 메시지 (폼의 해당 칸 아래에 표시) */
    fields?: FieldErrors;
  };
};
