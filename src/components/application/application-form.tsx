"use client";

import {
  type ComponentProps,
  type FocusEvent,
  type FormEvent,
  type ReactNode,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";

import type {
  ApiErrorResponse,
  ApplicationSuccessResponse,
} from "@/lib/event-application/api-types";
import { APP_STORE_URL } from "@/lib/event";
import { AREAS, QUESTION_TYPES } from "@/lib/event-application/options";
import {
  type EventApplicationField,
  NICKNAME_MAX,
  NICKNAME_MIN,
  eventApplicationSchema,
  toFieldErrors,
} from "@/lib/event-application/schema";

import { Listbox } from "./listbox";
import { WeaknessCardView } from "./weakness-card-view";

type FormValues = {
  nickname: string;
  email: string;
  area: string;
  questionType: string;
  agreedToPrivacy: boolean;
};

type FieldErrors = Partial<Record<EventApplicationField, string>>;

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



function ApplicationSuccess({ data }: { data: ApplicationSuccessResponse["data"] }) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  // 폼이 사라지고 결과로 바뀌었음을 스크린리더 사용자에게도 알리기 위해 제목으로 포커스를 옮긴다.
  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <div className="space-y-5">
      <div>
        <p className="text-sm font-semibold text-brand-600">신청 완료</p>
        <h2
          ref={headingRef}
          tabIndex={-1}
          className="mt-1 text-[22px] leading-snug font-bold text-ink outline-none"
        >
          {data.nickname}님의 약점 카드가 도착했어요
        </h2>
      </div>

      <WeaknessCardView card={data.card} />

      <a
        href={APP_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-ink text-[16px] font-bold text-white transition-colors hover:bg-ink/90 focus-visible:ring-4 focus-visible:ring-brand-300 focus-visible:outline-none"
      >
        천지문 앱에서 시선 리포트 받기
        <ArrowIcon className="transition-transform group-hover:translate-x-0.5" />
      </a>
      <p className="text-center text-[13px] text-ink-subtle">
        앱에서 지문을 읽으면 내 시선이 어디서 머물렀는지 확인할 수 있어요.
      </p>
    </div>
  );
}


const controlBase =
  "w-full rounded-xl border bg-white px-4 text-[15px] text-ink transition-[border-color,box-shadow] outline-none placeholder:text-ink-subtle hover:border-brand-300 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15";

const controlError =
  "border-danger hover:border-danger focus:border-danger focus:ring-danger/15";

function FieldShell({
  id,
  label,
  error,
  hint,
  counter,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  counter?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-[14px] font-semibold text-ink">
        {label}
      </label>
      {children}
      {(error || hint || counter) && (
        <div className="mt-1.5 flex items-start justify-between gap-3 text-[13px]">
          {error ? (
            <p id={`${id}-message`} className="flex items-center gap-1 font-medium text-danger">
              <AlertIcon />
              {error}
            </p>
          ) : (
            <p id={`${id}-message`} className="text-ink-subtle">
              {hint}
            </p>
          )}
          {counter && (
            <span className="shrink-0 text-ink-subtle tabular-nums" aria-hidden>
              {counter}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

function TextField({
  name,
  label,
  value,
  error,
  hint,
  counter,
  onChange,
  onBlur,
  ...inputProps
}: {
  name: EventApplicationField;
  label: string;
  value: string;
  error?: string;
  hint?: string;
  counter?: string;
  onChange: (value: string) => void;
  onBlur: () => void;
} & Pick<
  ComponentProps<"input">,
  "type" | "placeholder" | "autoComplete" | "inputMode" | "maxLength"
>) {
  const id = useId();
  return (
    <FieldShell id={id} label={label} error={error} hint={hint} counter={counter}>
      <input
        id={id}
        name={name}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        aria-invalid={!!error}
        aria-describedby={`${id}-message`}
        className={`${controlBase} h-12 ${error ? controlError : "border-line-strong"}`}
        {...inputProps}
      />
    </FieldShell>
  );
}

const EMAIL_DOMAINS = ["naver.com", "gmail.com", "daum.net", "hanmail.net", "kakao.com", "nate.com"];
const CUSTOM_DOMAIN = "custom";
const DOMAIN_OPTIONS = [
  ...EMAIL_DOMAINS.map((domain) => ({ value: domain, label: domain })),
  { value: CUSTOM_DOMAIN, label: "직접 입력" },
];

/** 아이디와 도메인을 따로 입력받아 하나의 이메일 문자열로 합친다. */
function EmailField({
  error,
  onChange,
  onBlur,
}: {
  error?: string;
  onChange: (email: string) => void;
  onBlur: () => void;
}) {
  const id = useId();
  const customInputRef = useRef<HTMLInputElement>(null);
  const domainId = useId();
  const [local, setLocal] = useState("");
  const [domainChoice, setDomainChoice] = useState("");
  const [customDomain, setCustomDomain] = useState("");

  function emit(nextLocal: string, nextChoice: string, nextCustom: string) {
    const domain = nextChoice === CUSTOM_DOMAIN ? nextCustom.trim() : nextChoice;
    // 아이디가 비어 있으면 '미입력'으로 취급해, 도메인만 고른 상태에서 형식 오류가 뜨지 않게 한다.
    onChange(nextLocal ? `${nextLocal}@${domain}` : "");
  }

  /** 자동완성이나 붙여넣기로 전체 주소가 들어오면 아이디와 도메인으로 나눈다. */
  function handleLocalChange(raw: string) {
    const at = raw.indexOf("@");
    if (at === -1) {
      setLocal(raw);
      emit(raw, domainChoice, customDomain);
      return;
    }
    const nextLocal = raw.slice(0, at);
    const pastedDomain = raw.slice(at + 1).trim().toLowerCase();
    const isPreset = EMAIL_DOMAINS.includes(pastedDomain);
    const nextChoice = pastedDomain === "" ? domainChoice : isPreset ? pastedDomain : CUSTOM_DOMAIN;
    const nextCustom = pastedDomain !== "" && !isPreset ? pastedDomain : customDomain;
    setLocal(nextLocal);
    setDomainChoice(nextChoice);
    setCustomDomain(nextCustom);
    emit(nextLocal, nextChoice, nextCustom);
  }

  function handleChoiceChange(choice: string) {
    setDomainChoice(choice);
    emit(local, choice, customDomain);
    // 직접 입력 ↔ 목록 전환 시 화면에 새로 나타난 칸으로 포커스를 옮긴다.
    requestAnimationFrame(() =>
      (choice === CUSTOM_DOMAIN ? customInputRef.current : document.getElementById(domainId))?.focus(),
    );
  }

  /** 아이디·도메인 칸 사이를 오갈 때는 검증하지 않고, 이메일 영역을 벗어날 때만 검증한다. */
  function handleGroupBlur(event: FocusEvent<HTMLDivElement>) {
    if (event.currentTarget.contains(event.relatedTarget as Node | null)) return;
    onBlur();
  }

  const border = error ? controlError : "border-line-strong";
  const describedBy = `${id}-message`;

  return (
    <FieldShell
      id={id}
      label="이메일"
      error={error}
      hint="약점 카드와 결과 리포트 안내를 보내드려요"
    >
      <div
        onBlur={handleGroupBlur}
        className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2"
      >
        <input
          id={id}
          name="email"
          value={local}
          onChange={(e) => handleLocalChange(e.target.value)}
          placeholder="아이디"
          autoComplete="email"
          inputMode="email"
          autoCapitalize="none"
          spellCheck={false}
          aria-invalid={!!error}
          aria-describedby={describedBy}
          className={`${controlBase} h-12 ${border}`}
        />
        <span aria-hidden className="text-[15px] font-semibold text-ink-muted">
          @
        </span>
        {domainChoice === CUSTOM_DOMAIN ? (
          <div className="relative">
            <input
              ref={customInputRef}
              name="emailDomain"
              value={customDomain}
              onChange={(e) => {
                setCustomDomain(e.target.value);
                emit(local, CUSTOM_DOMAIN, e.target.value);
              }}
              placeholder="example.com"
              inputMode="url"
              autoCapitalize="none"
              spellCheck={false}
              aria-label="이메일 도메인 직접 입력"
              aria-invalid={!!error}
              aria-describedby={describedBy}
              className={`${controlBase} h-12 pr-10 ${border}`}
            />
            <button
              type="button"
              onClick={() => handleChoiceChange("")}
              aria-label="도메인 목록에서 고르기"
              className="absolute top-1/2 right-2 flex size-7 -translate-y-1/2 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-brand-50 hover:text-brand-600 focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:outline-none"
            >
              <ChevronIcon className="size-4" />
            </button>
          </div>
        ) : (
          <Listbox
            id={domainId}
            name="emailDomain"
            value={domainChoice}
            options={DOMAIN_OPTIONS}
            placeholder="선택"
            onChange={handleChoiceChange}
            ariaLabel="이메일 도메인"
            invalid={!!error}
            describedBy={describedBy}
            className={`${controlBase} h-12 w-full cursor-pointer pr-3 ${border}`}
          />
        )}
      </div>
    </FieldShell>
  );
}

function SelectField({
  name,
  label,
  placeholder,
  options,
  value,
  error,
  onChange,
}: {
  name: EventApplicationField;
  label: string;
  placeholder: string;
  options: readonly { value: string; label: string }[];
  value: string;
  error?: string;
  onChange: (value: string) => void;
}) {
  const id = useId();
  return (
    <FieldShell id={id} label={label} error={error}>
      <Listbox
        id={id}
        name={name}
        value={value}
        options={options}
        placeholder={placeholder}
        onChange={onChange}
        invalid={!!error}
        describedBy={error ? `${id}-message` : undefined}
        className={`${controlBase} h-12 w-full cursor-pointer pr-3 ${error ? controlError : "border-line-strong"}`}
      />
    </FieldShell>
  );
}

function ConsentField({
  checked,
  error,
  onChange,
}: {
  checked: boolean;
  error?: string;
  onChange: (value: boolean) => void;
}) {
  const id = useId();
  return (
    <div>
      <label
        htmlFor={id}
        className={`flex cursor-pointer items-start gap-3 rounded-xl border px-4 py-3.5 transition-colors ${
          error
            ? "border-danger bg-danger-50"
            : checked
              ? "border-brand-300 bg-brand-50"
              : "border-line bg-white hover:border-brand-300"
        }`}
      >
        <input
          id={id}
          name="agreedToPrivacy"
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          aria-invalid={!!error}
          aria-describedby={`${id}-message`}
          className="mt-0.5 size-5 shrink-0 cursor-pointer accent-brand-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
        />
        <span className="text-[14px] leading-relaxed text-ink">
          <b className="font-semibold text-brand-600">[필수]</b> 이벤트 안내를 위한 닉네임·이메일
          수집·이용에 동의해요.
          <span id={`${id}-message`} className="mt-0.5 block text-[13px] text-ink-subtle">
            {error ? (
              <span className="font-medium text-danger">{error}</span>
            ) : (
              "이벤트 종료 후 지체 없이 파기해요."
            )}
          </span>
        </span>
      </label>
    </div>
  );
}


function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={`size-5 ${className}`} fill="none" aria-hidden>
      <path
        d="M4 10h11m0 0-4.5-4.5M15 10l-4.5 4.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={`size-5 ${className}`} fill="none" aria-hidden>
      <path
        d="m6 8 4 4 4-4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function AlertIcon() {
  return (
    <svg viewBox="0 0 16 16" className="size-3.5 shrink-0" fill="currentColor" aria-hidden>
      <path d="M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13Zm-.75 3.5h1.5v4.25h-1.5V5ZM8 11.75a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8Z" />
    </svg>
  );
}

function Spinner() {
  return (
    <svg viewBox="0 0 24 24" className="size-5 animate-spin" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.3" strokeWidth="3" />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
