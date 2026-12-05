import { type FocusEvent, useId, useRef, useState } from "react";

import {
  EMAIL_DOMAINS,
  composeEmail,
  isPresetDomain,
  splitEmailInput,
} from "@/lib/event-application/email";

import { ChevronIcon } from "../ui/icons";
import { FieldShell, controlBase, controlError } from "./form-fields";
import { Listbox } from "./listbox";

const CUSTOM_DOMAIN = "custom";
const DOMAIN_OPTIONS = [
  ...EMAIL_DOMAINS.map((domain) => ({ value: domain, label: domain })),
  { value: CUSTOM_DOMAIN, label: "직접 입력" },
];

/** 아이디와 도메인을 따로 입력받아 하나의 이메일 문자열로 합친다. */
export function EmailField({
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
    onChange(composeEmail(nextLocal, nextChoice === CUSTOM_DOMAIN ? nextCustom : nextChoice));
  }

  /** 자동완성이나 붙여넣기로 전체 주소가 들어오면 아이디와 도메인으로 나눈다. */
  function handleLocalChange(raw: string) {
    const { local: nextLocal, domain } = splitEmailInput(raw);
    let nextChoice = domainChoice;
    let nextCustom = customDomain;
    if (domain) {
      nextChoice = isPresetDomain(domain) ? domain : CUSTOM_DOMAIN;
      if (nextChoice === CUSTOM_DOMAIN) nextCustom = domain;
    }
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
      (choice === CUSTOM_DOMAIN
        ? customInputRef.current
        : document.getElementById(domainId)
      )?.focus(),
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
