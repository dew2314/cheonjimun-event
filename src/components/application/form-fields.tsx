import { type ComponentProps, type ReactNode, useId } from "react";

import type { EventApplicationField } from "@/lib/event-application/schema";

import { AlertIcon } from "../ui/icons";
import { type ListboxOption, Listbox } from "./listbox";

export const controlBase =
  "w-full rounded-xl border bg-white px-4 text-[15px] text-ink transition-[border-color,box-shadow] outline-none placeholder:text-ink-subtle hover:border-brand-300 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15";

export const controlError =
  "border-danger hover:border-danger focus:border-danger focus:ring-danger/15";

export function FieldShell({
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

export function TextField({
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
} & Pick<ComponentProps<"input">, "placeholder" | "autoComplete" | "maxLength">) {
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

export function SelectField({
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
  options: readonly ListboxOption[];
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

export function ConsentField({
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
