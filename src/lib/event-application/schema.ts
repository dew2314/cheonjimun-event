import { z } from "zod";

import { AREA_VALUES, QUESTION_TYPE_VALUES } from "./options";

export const NICKNAME_MIN = 2;
export const NICKNAME_MAX = 12;
const EMAIL_MAX = 254;

/**
 * 이벤트 신청 입력 스키마. 클라이언트 폼 검증과 API 검증에서 같은 규칙을 쓴다.
 * - 닉네임·이메일은 앞뒤 공백을 제거하고, 이메일은 소문자로 정규화한다.
 * - 정의되지 않은 필드는 무시(strip)한다.
 */
export const eventApplicationSchema = z.object({
  nickname: z
    .string({ error: "닉네임을 입력해주세요." })
    .trim()
    .min(1, "닉네임을 입력해주세요.")
    .min(NICKNAME_MIN, `닉네임은 ${NICKNAME_MIN}~${NICKNAME_MAX}자로 입력해주세요.`)
    .max(NICKNAME_MAX, `닉네임은 ${NICKNAME_MIN}~${NICKNAME_MAX}자로 입력해주세요.`)
    .regex(/^[가-힣a-zA-Z0-9]+$/, "닉네임은 한글, 영문, 숫자만 사용할 수 있어요."),

  email: z
    .string({ error: "이메일을 입력해주세요." })
    .trim()
    .toLowerCase()
    .min(1, "이메일을 입력해주세요.")
    .max(EMAIL_MAX, "이메일이 너무 길어요.")
    .pipe(z.email("이메일 형식을 확인해주세요.")),

  area: z.enum(AREA_VALUES, { error: "취약 영역을 선택해주세요." }),

  questionType: z.enum(QUESTION_TYPE_VALUES, { error: "문항 유형을 선택해주세요." }),

  agreedToPrivacy: z.literal(true, { error: "개인정보 수집·이용에 동의해주세요." }),
});

export type EventApplicationInput = z.input<typeof eventApplicationSchema>;
export type EventApplication = z.output<typeof eventApplicationSchema>;
export type EventApplicationField = keyof EventApplication;

/** 필드별로 첫 번째 에러 메시지만 모은다. (폼에서 필드 아래에 한 줄씩 보여주기 위함) */
export function toFieldErrors(
  error: z.ZodError,
): Partial<Record<EventApplicationField, string>> {
  const fields: Partial<Record<EventApplicationField, string>> = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && key in eventApplicationSchema.shape) {
      fields[key as EventApplicationField] ??= issue.message;
    }
  }
  return fields;
}
