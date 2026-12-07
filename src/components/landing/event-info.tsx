import type { ReactNode } from "react";

import { EVENT } from "@/lib/event";

import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

const STEPS: { title: string; description: string; icon: ReactNode }[] = [
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="size-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M15.5 4.5 19.5 8.5 9 19H5v-4L15.5 4.5Z" />
        <path d="m13 7 4 4" />
      </svg>
    ),
    title: "신청 폼 작성",
    description: "닉네임, 이메일과 자주 틀리는 영역·문항 유형을 골라요.",
  },
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="size-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="4" y="3.5" width="16" height="17" rx="3" />
        <path d="M8 9h8M8 13h5" />
      </svg>
    ),
    title: "약점 카드 바로 확인",
    description: "신청하자마자 왜 틀리는지와 읽기 팁이 담긴 카드를 받아요.",
  },
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="size-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" />
        <path d="M9.5 9.5s1-1.5 2.5-1.5 2.5 1.5 2.5 1.5-1 1.5-2.5 1.5-2.5-1.5-2.5-1.5Z" />
        <path d="M11 18.5h2" />
      </svg>
    ),
    title: "앱에서 시선 리포트",
    description: "천지문 앱으로 지문을 읽으며 내 시선이 머문 곳을 확인해요.",
  },
];

const DETAILS = [
  { label: "기간", value: EVENT.periodFullLabel },
  { label: "대상", value: `비문학이 막막한 ${EVENT.target} 수험생` },
  { label: "혜택", value: "참여자 전원 약점 카드 즉시 발급" },
];

export function EventInfo() {
  return (
    <section
      id="event-info"
      aria-labelledby="event-info-title"
      className="scroll-mt-16 bg-brand-50/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          id="event-info-title"
          eyebrow="이벤트 안내"
          title="참여는 이렇게 간단해요"
        />

        <ol className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3 lg:mt-14">
          {STEPS.map((step, index) => (
            <li key={step.title} className="relative">
              <Reveal delay={index * 120} className="h-full">
                <div className="h-full rounded-[28px] border border-line bg-white p-6 shadow-card sm:p-7">
                  <div className="flex items-center justify-between">
                    <span className="flex size-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                      {step.icon}
                    </span>
                    <span className="text-[13px] font-extrabold tracking-wide text-brand-500">
                      STEP {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="mt-5 text-[19px] font-bold text-ink">{step.title}</p>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">
                    {step.description}
                  </p>
                </div>
              </Reveal>
              {index < STEPS.length - 1 && (
                <span
                  aria-hidden
                  className="absolute top-1/2 -right-[18px] z-10 hidden size-8 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-white text-brand-600 shadow-card md:flex"
                >
                  <svg viewBox="0 0 16 16" className="size-4" fill="none">
                    <path
                      d="m6 3.5 4.5 4.5L6 12.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              )}
            </li>
          ))}
        </ol>

        <Reveal className="mt-5">
          <dl className="grid grid-cols-1 divide-y divide-line rounded-[28px] border border-line bg-white px-6 sm:px-8 md:grid-cols-3 md:divide-x md:divide-y-0 md:px-0 md:py-6">
            {DETAILS.map((item) => (
              <div key={item.label} className="py-4 md:px-8 md:py-0">
                <dt className="text-[13px] font-semibold text-brand-600">{item.label}</dt>
                <dd className="mt-1 text-[16px] font-bold text-ink">{item.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
