import type { ReactNode } from "react";

import { SectionHeading } from "./section-heading";

const FEATURES: { title: string; description: string; visual: ReactNode }[] = [
  {
    title: "읽는 눈을 기록해요",
    description: "스마트폰 카메라만으로 어디에 오래 머물고, 어디로 되돌아갔는지 살펴봐요.",
    visual: <GazeVisual />,
  },
  {
    title: "약점을 유형별로 보여줘요",
    description: "영역과 문항 유형별로 내가 어디서 자주 흔들리는지 한눈에 확인해요.",
    visual: <ChartVisual />,
  },
  {
    title: "매일 3지문으로 습관을 만들어요",
    description: "하루 3개 비문학 지문으로 약점을 꾸준히 보완해요.",
    visual: <StreakVisual />,
  },
];

export function Features() {
  return (
    <section
      id="features"
      aria-labelledby="features-title"
      className="scroll-mt-4 bg-brand-50/60 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          id="features-title"
          eyebrow="왜 약점부터?"
          title={
            <>
              채점만으로는
              <br className="sm:hidden" /> 틀린 이유를 알 수 없어요
            </>
          }
          description="천지문은 정답 여부가 아니라, 문제를 푸는 동안 내 눈이 지문 어디에 머물렀는지를 함께 봐요."
        />

        <ol className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {FEATURES.map((feature, index) => (
            <li
              key={feature.title}
              className="flex flex-col rounded-[28px] border border-line bg-white p-6 shadow-card transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-float sm:p-7"
            >
              <div
                aria-hidden
                className="flex h-36 items-center justify-center rounded-2xl bg-brand-50"
              >
                {feature.visual}
              </div>
              <p className="mt-6 text-[13px] font-bold text-brand-600 tabular-nums">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-1 text-[19px] font-bold text-ink">{feature.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">
                {feature.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function GazeVisual() {
  return (
    <svg viewBox="0 0 200 100" className="w-48">
      {[18, 40, 62, 84].map((y, i) => (
        <rect key={y} x="10" y={y - 4} width={[180, 160, 176, 120][i]} height="8" rx="4" fill="#fff" />
      ))}
      <path
        d="M150 40 C 120 6, 70 6, 46 18"
        fill="none"
        stroke="var(--color-brand-500)"
        strokeWidth="2"
        strokeDasharray="4 4"
        strokeLinecap="round"
      />
      <circle cx="46" cy="18" r="6" fill="var(--color-accent-400)" stroke="#fff" strokeWidth="2" />
      <circle cx="100" cy="40" r="10" fill="var(--color-accent-400)" stroke="#fff" strokeWidth="2" />
      <circle cx="150" cy="40" r="7" fill="var(--color-accent-400)" stroke="#fff" strokeWidth="2" />
    </svg>
  );
}

function ChartVisual() {
  const bars = [
    { label: "추론", value: 78, strong: true },
    { label: "구조", value: 52 },
    { label: "세부", value: 30 },
  ];
  return (
    <div className="w-48 space-y-2.5">
      {bars.map((bar) => (
        <div key={bar.label} className="flex items-center gap-2.5">
          <span className="w-7 text-[11px] font-semibold text-ink-muted">{bar.label}</span>
          <span className="h-3 flex-1 overflow-hidden rounded-full bg-white">
            <span
              className={`block h-full rounded-full ${bar.strong ? "bg-brand-500" : "bg-brand-200"}`}
              style={{ width: `${bar.value}%` }}
            />
          </span>
        </div>
      ))}
    </div>
  );
}

function StreakVisual() {
  const days = ["월", "화", "수", "목", "금", "토", "일"];
  const done = 4;
  return (
    <div className="flex gap-1.5">
      {days.map((day, i) => (
        <div key={day} className="flex flex-col items-center gap-1.5">
          <span
            className={`flex size-6 items-center justify-center rounded-full text-[10px] font-bold ${
              i < done
                ? "bg-brand-500 text-white"
                : i === done
                  ? "border-2 border-dashed border-brand-300 bg-white text-brand-500"
                  : "bg-white text-ink-subtle"
            }`}
          >
            {i < done ? "3" : ""}
          </span>
          <span className="text-[10px] font-medium text-ink-muted">{day}</span>
        </div>
      ))}
    </div>
  );
}
