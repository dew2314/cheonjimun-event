"use client";

import { type FormEvent, useRef, useState } from "react";

import type {
  ApiErrorResponse,
  ApplicationSuccessResponse,
} from "@/lib/event-application/api-types";
import { AREAS, QUESTION_TYPES } from "@/lib/event-application/options";
import {
  type EventApplicationField,
  type FieldErrors,
  NICKNAME_MAX,
  NICKNAME_MIN,
  eventApplicationSchema,
  toFieldErrors,
} from "@/lib/event-application/schema";

import { ArrowIcon, Spinner } from "../ui/icons";
import { ApplicationSuccess } from "./application-success";
import { EmailField } from "./email-field";
import { ConsentField, SelectField, TextField } from "./form-fields";

type FormValues = {
  nickname: string;
  email: string;
  area: string;
  questionType: string;
  agreedToPrivacy: boolean;
};

type Status =
  | { type: "idle" }
  | { type: "submitting" }
  | { type: "failed"; message: string }
  | { type: "success"; data: ApplicationSuccessResponse["data"] };

/** 에러가 있을 때 포커스를 옮길 순서 (화면 위 → 아래) */
const FIELD_ORDER: EventApplicationField[] = [
  "nickname",
  "email",
  "area",
  "questionType",
  "agreedToPrivacy",
];

const INITIAL_VALUES: FormValues = {
  nickname: "",
  email: "",
  area: "",
  questionType: "",
  agreedToPrivacy: false,
};

function validateField(field: EventApplicationField, values: FormValues) {
  const result = eventApplicationSchema.shape[field].safeParse(values[field]);
  return result.success ? undefined : result.error.issues[0]?.message;
}

export function ApplicationForm() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>({ type: "idle" });
  const formRef = useRef<HTMLFormElement>(null);

  function update<K extends keyof FormValues>(field: K, value: FormValues[K]) {
    const next = { ...values, [field]: value };
    setValues(next);
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: validateField(field, next) }));
    }
  }

  /** 입력칸을 벗어날 때 검증 (아무것도 입력하지 않고 지나간 경우는 제외) */
  function handleBlur(field: EventApplicationField) {
    if (values[field] === "") return;
    setErrors((prev) => ({ ...prev, [field]: validateField(field, values) }));
  }

  function showErrors(fieldErrors: FieldErrors) {
    setErrors(fieldErrors);
    const first = FIELD_ORDER.find((field) => fieldErrors[field]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status.type === "submitting") return;

    const parsed = eventApplicationSchema.safeParse(values);
    if (!parsed.success) {
      showErrors(toFieldErrors(parsed.error));
      return;
    }

    setStatus({ type: "submitting" });
    try {
      const response = await fetch("/api/event-applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      if (response.ok) {
        const { data } = (await response.json()) as ApplicationSuccessResponse;
        setStatus({ type: "success", data });
        return;
      }

      const { error } = (await response.json()) as ApiErrorResponse;
      if (error.fields) {
        setStatus({ type: "idle" });
        showErrors(error.fields);
        return;
      }
      setStatus({ type: "failed", message: error.message });
    } catch {
      setStatus({
        type: "failed",
        message: "네트워크 연결을 확인한 뒤 다시 시도해주세요.",
      });
    }
  }

  if (status.type === "success") {
    return <ApplicationSuccess data={status.data} />;
  }

  const submitting = status.type === "submitting";

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-5">
      <TextField
        name="nickname"
        label="닉네임"
        placeholder="예) 비문학도전러"
        autoComplete="nickname"
        maxLength={20}
        value={values.nickname}
        error={errors.nickname}
        hint={`${NICKNAME_MIN}~${NICKNAME_MAX}자, 한글·영문·숫자`}
        counter={`${values.nickname.trim().length}/${NICKNAME_MAX}`}
        onChange={(v) => update("nickname", v)}
        onBlur={() => handleBlur("nickname")}
      />

      <EmailField
        error={errors.email}
        onChange={(v) => update("email", v)}
        onBlur={() => handleBlur("email")}
      />

      <div className="grid gap-5 sm:grid-cols-2 sm:gap-3">
        <SelectField
          name="area"
          label="자주 틀리는 영역"
          placeholder="영역 선택"
          options={AREAS}
          value={values.area}
          error={errors.area}
          onChange={(v) => update("area", v)}
        />
        <SelectField
          name="questionType"
          label="자주 틀리는 문항"
          placeholder="문항 유형 선택"
          options={QUESTION_TYPES}
          value={values.questionType}
          error={errors.questionType}
          onChange={(v) => update("questionType", v)}
        />
      </div>

      <ConsentField
        checked={values.agreedToPrivacy}
        error={errors.agreedToPrivacy}
        onChange={(v) => update("agreedToPrivacy", v)}
      />

      {status.type === "failed" && (
        <p
          role="alert"
          className="rounded-xl bg-danger-50 px-4 py-3 text-sm font-medium text-danger"
        >
          {status.message}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        aria-busy={submitting}
        className="group flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-brand-600 text-[16px] font-bold text-white shadow-[0_8px_20px_-6px_rgb(95_65_204/0.5)] transition-[background-color,transform] hover:bg-brand-700 focus-visible:ring-4 focus-visible:ring-brand-300 focus-visible:outline-none active:scale-[0.99] disabled:cursor-wait disabled:opacity-80"
      >
        {submitting ? (
          <>
            <Spinner />
            신청하는 중
          </>
        ) : (
          <>
            무료로 내 약점 카드 받기
            <ArrowIcon className="transition-transform group-hover:translate-x-0.5" />
          </>
        )}
      </button>
    </form>
  );
}
