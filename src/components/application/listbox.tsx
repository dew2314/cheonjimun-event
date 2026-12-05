"use client";

import { type KeyboardEvent, useEffect, useId, useRef, useState } from "react";

export type ListboxOption = { value: string; label: string };

/**
 * 사이트 스타일에 맞춘 선택 목록 (WAI-ARIA select-only combobox 패턴).
 * 포커스는 버튼에 둔 채 aria-activedescendant로 현재 항목을 알린다.
 * - ↑/↓ Home/End 이동, Enter·Space 선택, Esc 닫기, Tab 닫고 다음으로 이동
 */
export function Listbox({
  id,
  name,
  value,
  options,
  placeholder,
  onChange,
  invalid = false,
  describedBy,
  ariaLabel,
  className = "",
}: {
  id?: string;
  name?: string;
  value: string;
  options: readonly ListboxOption[];
  placeholder: string;
  onChange: (value: string) => void;
  invalid?: boolean;
  describedBy?: string;
  ariaLabel?: string;
  className?: string;
}) {
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const selectedIndex = options.findIndex((option) => option.value === value);
  const selected = options[selectedIndex];
  const optionId = (index: number) => `${listId}-option-${index}`;

  function openList() {
    setActiveIndex(selectedIndex >= 0 ? selectedIndex : 0);
    setOpen(true);
  }

  function choose(index: number) {
    onChange(options[index].value);
    setOpen(false);
    triggerRef.current?.focus();
  }

  useEffect(() => {
    if (!open) return;
    const closeOnOutside = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", closeOnOutside);
    return () => document.removeEventListener("pointerdown", closeOnOutside);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    listRef.current
      ?.querySelector(`[data-index="${activeIndex}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [open, activeIndex]);

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(event.key)) {
        event.preventDefault();
        openList();
      }
      return;
    }

    const last = options.length - 1;
    const moves: Record<string, () => number> = {
      ArrowDown: () => Math.min(activeIndex + 1, last),
      ArrowUp: () => Math.max(activeIndex - 1, 0),
      Home: () => 0,
      End: () => last,
    };

    if (event.key in moves) {
      event.preventDefault();
      setActiveIndex(moves[event.key]());
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (activeIndex >= 0) choose(activeIndex);
    } else if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
    } else if (event.key === "Tab") {
      setOpen(false);
    }
  }

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={triggerRef}
        id={id}
        name={name}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open && activeIndex >= 0 ? optionId(activeIndex) : undefined}
        aria-invalid={invalid}
        aria-describedby={describedBy}
        aria-label={ariaLabel}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={handleKeyDown}
        className={`flex items-center justify-between gap-2 text-left ${className} ${
          open ? "border-brand-500 ring-4 ring-brand-500/15" : ""
        }`}
      >
        <span className={`truncate ${selected ? "text-ink" : "text-ink-subtle"}`}>
          {selected?.label ?? placeholder}
        </span>
        <svg
          viewBox="0 0 20 20"
          className={`size-5 shrink-0 text-ink-muted transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          fill="none"
          aria-hidden
        >
          <path
            d="m6 8 4 4 4-4"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <ul
        ref={listRef}
        id={listId}
        role="listbox"
        aria-label={ariaLabel}
        hidden={!open}
        // 항목을 눌러도 버튼 포커스가 유지되도록 (주변 blur 검증이 먼저 실행되지 않게)
        onMouseDown={(event) => event.preventDefault()}
        className="absolute inset-x-0 top-full z-30 mt-2 max-h-80 origin-top overflow-y-auto rounded-2xl border border-line bg-white p-1.5 shadow-float motion-safe:animate-pop"
      >
        {options.map((option, index) => {
          const isSelected = index === selectedIndex;
          return (
            <li
              key={option.value}
              id={optionId(index)}
              data-index={index}
              role="option"
              aria-selected={isSelected}
              onClick={() => choose(index)}
              onPointerMove={() => setActiveIndex(index)}
              className={`flex cursor-pointer items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-[15px] transition-colors ${
                index === activeIndex ? "bg-brand-50" : ""
              } ${isSelected ? "font-semibold text-brand-600" : "text-ink"}`}
            >
              {option.label}
              {isSelected && (
                <svg viewBox="0 0 16 16" className="size-4 shrink-0" fill="none" aria-hidden>
                  <path
                    d="m3.5 8.5 3 3 6-7"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
