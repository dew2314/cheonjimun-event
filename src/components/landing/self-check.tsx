"use client";

import { useState } from "react";

import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

const SYMPTOMS = [
  "지문을 다 읽었는데, 선지를 보면 다시 지문을 뒤적여요",
  "한 문장을 몇 번씩 되돌아 읽게 돼요",
  "해설을 보면 이해되는데, 비슷한 문제를 또 틀려요",
  "시간이 모자라 마지막 지문은 거의 찍어요",
];

function resultFor(count: number) {
  if (count === 0)
    return {
      title: "해당하는 항목을 눌러 보세요",
      body: "체크한 개수로 지금 읽기 습관을 짚어 드려요.",
    };
  if (count === 1)
    return {
      title: "가벼운 신호예요",
      body: "한 가지 습관이 반복되면 특정 유형에서 점수가 새기 시작해요.",
    };
  if (count < SYMPTOMS.length)
    return {
      title: "읽는 습관에서 약점이 생기고 있어요",
      body: "문제를 더 푸는 것보다, 어디서 흔들리는지 먼저 아는 게 빨라요.",
    };
  return {
    title: "지금이 약점을 찾을 때예요",
    body: "모두 해당한다면 읽는 방식 자체를 점검해 볼 시점이에요.",
  };
}

export function SelfCheck() {
  const [checked, setChecked] = useState<boolean[]>(() => SYMPTOMS.map(() => false));
  const count = checked.filter(Boolean).length;
  const result = resultFor(count);

  const toggle = (index: number) =>
    setChecked((prev) => prev.map((value, i) => (i === index ? !value : value)));

  return (
    <section aria-labelledby="self-check-title" className="py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
        <div className="flex flex-col">
          <SectionHeading
            id="self-check-title"
            eyebrow="30초 셀프 체크"
            title={
              <>
                이런 적,
                <br />
                있지 않나요?
              </>
            }
            description="하나라도 해당한다면 실력보다 읽는 습관이 문제일 수 있어요."
          />

          <div
            className="mt-8 rounded-[24px] border border-line bg-brand-50 p-6 lg:mt-auto"
            aria-live="polite"
          >
            <div className="flex items-baseline gap-2">
              <span className="text-[40px] leading-none font-extrabold text-brand-600 tabular-nums">
                {count}
              </span>
              <span className="text-[15px] font-semibold text-ink-muted">
                / {SYMPTOMS.length}개 해당
              </span>
            </div>
            <p className="mt-4 text-[18px] font-bold text-ink">{result.title}</p>
            <p className="mt-1 text-[15px] leading-relaxed text-ink-muted">{result.body}</p>
            {count > 0 && (
              <a
                href="#apply"
                className="group mt-5 inline-flex items-center gap-1.5 rounded-lg text-[15px] font-bold text-brand-600 focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:outline-none motion-safe:animate-rise-in"
              >
                내 약점 카드로 확인하기
                <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
                  →
                </span>
              </a>
            )}
          </div>
        </div>

        <ul className="space-y-3">
          {SYMPTOMS.map((symptom, index) => (
            <li key={symptom}>
              <Reveal delay={index * 80}>
                <button
                  type="button"
                  aria-pressed={checked[index]}
                  onClick={() => toggle(index)}
                  className="group/item flex w-full items-center gap-4 rounded-[20px] border border-line bg-white p-5 text-left shadow-card transition-[border-color,background-color,transform] duration-200 hover:-translate-y-0.5 hover:border-brand-300 focus-visible:ring-4 focus-visible:ring-brand-200 focus-visible:outline-none active:scale-[0.99] aria-pressed:border-brand-500 aria-pressed:bg-brand-50 sm:p-6"
                >
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full border-2 border-line-strong bg-white transition-colors group-aria-pressed/item:border-brand-600 group-aria-pressed/item:bg-brand-600">
                    <svg
                      viewBox="0 0 16 16"
                      className="size-4 text-white opacity-0 transition-opacity group-aria-pressed/item:opacity-100"
                      fill="none"
                      aria-hidden
                    >
                      <path
                        d="m3.5 8.5 3 3 6-7"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className="text-[16px] font-semibold text-ink sm:text-[17px]">
                    {symptom}
                  </span>
                </button>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
