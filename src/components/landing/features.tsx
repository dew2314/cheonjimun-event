import type { CSSProperties, ReactNode } from "react";

import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

const delay = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` });
const appear = "motion-safe:opacity-0 motion-safe:group-data-shown:animate-rise-in";
const popAppear = "motion-safe:opacity-0 motion-safe:group-data-shown:animate-pop-in";

export function Features() {
  return (
    <section
      id="features"
      aria-labelledby="features-title"
      className="scroll-mt-16 bg-brand-50/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          id="features-title"
          eyebrow="왜 천지문일까?"
          title={
            <>
              채점만으로는
              <br className="sm:hidden" /> 틀린 이유를 알 수 없어요
            </>
          }
          description="천지문은 정답 여부가 아니라, 문제를 푸는 동안 내 눈이 지문 어디에 머물렀는지를 함께 봐요."
        />

        <ul className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-14">
          <FeatureCard
            wide
            className="md:col-span-2"
            label="시선추적"
            title="읽는 눈을 기록해요"
            description="스마트폰 카메라만으로 어디에 오래 머물고, 어디로 되돌아갔는지 살펴봐요."
            visual={<CompareVisual />}
          />
          <FeatureCard
            delay={120}
            label="약점 분석"
            title="약점을 유형별로 보여줘요"
            description="영역과 문항 유형별로 어디서 자주 흔들리는지 한눈에 확인해요."
            visual={<ChartVisual />}
          />
          <FeatureCard
            delay={240}
            label="매일 훈련"
            title="하루 3지문으로 습관을 만들어요"
            description="짧고 꾸준하게, 약점 유형 위주로 읽기 훈련을 이어가요."
            visual={<StreakVisual />}
          />
        </ul>
      </div>
    </section>
  );
}

function FeatureCard({
  wide = false,
  className,
  delay: revealDelay = 0,
  label,
  title,
  description,
  visual,
}: {
  wide?: boolean;
  className?: string;
  delay?: number;
  label: string;
  title: string;
  description: string;
  visual: ReactNode;
}) {
  return (
    <li className={className}>
      <Reveal delay={revealDelay} className="h-full">
        <div
          className={`flex h-full flex-col gap-6 rounded-[28px] border border-line bg-white p-6 shadow-card transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-float sm:p-8 ${
            wide
              ? "lg:grid lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:items-center lg:gap-12 lg:p-10"
              : ""
          }`}
        >
          <div
            aria-hidden
            className={`flex items-center justify-center rounded-[20px] bg-brand-50 p-5 sm:p-6 ${
              wide ? "lg:order-last lg:py-8" : "h-48"
            }`}
          >
            {visual}
          </div>
          <div>
            <p className="text-[13px] font-bold text-brand-600">{label}</p>
            <h3
              className={`mt-1 font-bold text-ink ${wide ? "text-[22px] sm:text-[28px] lg:leading-snug" : "text-[20px] sm:text-[22px]"}`}
            >
              {title}
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-muted sm:text-[16px]">
              {description}
            </p>
          </div>
        </div>
      </Reveal>
    </li>
  );
}

function CompareVisual() {
  const findings = [
    <>
      3문단 한 문장에서 <b className="text-ink">4.2초</b> 머묾
    </>,
    <>
      근거 문장으로 <b className="text-ink">되돌아 읽기 3회</b>
    </>,
    <>
      → <b className="text-brand-600">추론</b> 문항의 근거를 놓쳤어요
    </>,
  ];

  return (
    <div className="w-full max-w-[580px]">
      <p className="mb-4 text-center text-[13px] font-semibold text-ink-muted">
        같은 오답, 전혀 다른 정보
      </p>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-[0.8fr_1.2fr] sm:gap-4">
        <div className="flex flex-col rounded-2xl bg-white p-5 ring-1 ring-line">
          <p className="text-[13px] font-semibold text-ink-subtle">일반 채점</p>
          <p className="mt-3 flex items-center gap-2 text-[28px] font-extrabold text-ink">
            17번
            <span className="rounded-full bg-danger-50 px-2 py-0.5 text-[12px] font-bold text-danger">
              오답
            </span>
          </p>
          <div className="mt-4 flex gap-1.5">
            {[1, 2, 3, 4, 5].map((mark, index) => (
              <span
                key={mark}
                className={`flex size-7 items-center justify-center rounded-full text-[12px] font-bold tabular-nums ${
                  index === 2
                    ? "bg-danger text-white"
                    : index === 4
                      ? "text-brand-600 ring-2 ring-brand-500"
                      : "text-ink-subtle ring-1 ring-line-strong"
                }`}
              >
                {mark}
              </span>
            ))}
          </div>
          <p className="mt-2 text-[12px] font-medium text-ink-subtle">내 답 3번 · 정답 5번</p>
          <div className="mt-auto pt-4">
            <p className="rounded-xl bg-[#f4f3f7] px-3 py-2.5 text-[13px] leading-snug text-ink-muted">
              왜 틀렸는지는 <b className="text-ink">알 수 없어요</b>
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-white p-5 shadow-float ring-2 ring-brand-300">
          <p className="flex items-center gap-1.5 text-[13px] font-bold text-brand-600">
            <span className="size-1.5 rounded-full bg-accent-400" />
            천지문 시선 리포트
          </p>
          <ul className="mt-4 space-y-2.5">
            {findings.map((finding, index) => (
              <li
                key={index}
                className={`rounded-xl bg-brand-50 px-3.5 py-2.5 text-[14px] leading-snug text-ink-muted ${appear}`}
                style={delay(300 + index * 250)}
              >
                {finding}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function ChartVisual() {
  const bars = [
    { label: "추론", value: 78, strong: true },
    { label: "구조", value: 52 },
    { label: "세부", value: 30 },
  ];
  return (
    <div className="w-full max-w-[260px] space-y-3">
      {bars.map((bar, index) => (
        <div key={bar.label} className="flex items-center gap-3">
          <span className="w-8 text-[12px] font-semibold text-ink-muted">{bar.label}</span>
          <span className="h-3.5 flex-1 overflow-hidden rounded-full bg-white">
            <span
              className={`block h-full origin-left rounded-full motion-safe:scale-x-0 motion-safe:group-data-shown:animate-grow-x ${bar.strong ? "bg-brand-500" : "bg-brand-200"}`}
              style={{ width: `${bar.value}%`, ...delay(300 + index * 150) }}
            />
          </span>
          <span
            className={`w-9 text-right text-[12px] font-bold tabular-nums ${bar.strong ? "text-brand-600" : "text-ink-subtle"}`}
          >
            {bar.value}%
          </span>
        </div>
      ))}
      <p className="pt-1 text-right text-[11px] font-medium text-ink-subtle">
        유형별 오답 비율 (예시)
      </p>
    </div>
  );
}

function StreakVisual() {
  const days = ["월", "화", "수", "목", "금", "토", "일"];
  const done = 4;
  return (
    <div className="flex gap-2">
      {days.map((day, i) => (
        <div key={day} className="flex flex-col items-center gap-1.5">
          <span
            className={`flex size-8 items-center justify-center rounded-full text-[11px] font-bold ${
              i < done
                ? `bg-brand-500 text-white ${popAppear}`
                : i === done
                  ? "border-2 border-dashed border-brand-300 bg-white text-brand-500"
                  : "bg-white text-ink-subtle"
            }`}
            style={i < done ? delay(300 + i * 120) : undefined}
          >
            {i < done ? "3" : ""}
          </span>
          <span className="text-[11px] font-medium text-ink-muted">{day}</span>
        </div>
      ))}
    </div>
  );
}
