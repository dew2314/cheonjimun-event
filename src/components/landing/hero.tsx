import { ApplicationForm } from "@/components/application/application-form";
import { EVENT } from "@/lib/event";

import { DdayBadge } from "./dday-badge";
import { HeroVisual } from "./hero-visual";

const HIGHLIGHTS = [
  { label: "참여 대상", value: EVENT.target },
  { label: "신청 시간", value: "약 1분" },
  { label: "참여 혜택", value: "약점 카드" },
];

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative mx-auto grid max-w-6xl grid-cols-1 gap-12 px-5 pt-6 pb-20 sm:px-8 lg:grid-cols-[minmax(0,1fr)_440px] lg:gap-16 lg:pt-12 lg:pb-28"
    >
      {/* 메시지 */}
      <div className="motion-safe:animate-fade-up">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-accent-400 px-3 py-1 text-[13px] font-extrabold tracking-wide text-ink">
            EVENT
          </span>
          <DdayBadge />
        </div>

        <p className="mt-6 text-[15px] font-semibold text-brand-600">
          시선추적 비문학 앱 천지문 × {EVENT.name}
        </p>
        <h1
          id="hero-title"
          className="mt-3 text-[44px] leading-[1.12] font-extrabold tracking-[-0.03em] text-ink sm:text-[60px]"
        >
          읽었는데 왜
          <br />
          <span className="text-brand-600">틀릴까?</span>
        </h1>
        <p className="mt-5 max-w-[30rem] text-[17px] leading-relaxed text-ink-muted sm:text-[18px]">
          자주 틀리는 영역과 문항만 알려주세요.
          <br className="hidden sm:block" /> 왜 틀리는지 짚어주는{" "}
          <b className="font-semibold text-ink">나만의 약점 카드</b>를 바로 받아보세요.
        </p>

        <dl className="mt-8 grid max-w-[30rem] grid-cols-3 divide-x divide-line rounded-2xl border border-line bg-white/70 py-4 backdrop-blur">
          {HIGHLIGHTS.map((item) => (
            <div key={item.label} className="min-w-0 px-3 text-center sm:px-5 sm:text-left">
              <dt className="text-[12px] font-medium text-ink-subtle">{item.label}</dt>
              <dd className="mt-1 text-[14px] font-bold text-ink sm:text-[15px]">{item.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-12 hidden lg:block">
          <HeroVisual />
        </div>
      </div>

      {/* 신청 폼 */}
      <div id="apply" className="scroll-mt-6 motion-safe:animate-fade-up lg:pt-4 [animation-delay:120ms]">
        <div className="rounded-[28px] border border-line bg-white p-6 shadow-card sm:p-8 lg:sticky lg:top-6">
          <div className="mb-6">
            <h2 className="text-[22px] font-bold text-ink">지금 신청하기</h2>
            <p className="mt-1 text-[14px] text-ink-muted">
              참여자 전원에게 약점 카드를 바로 보여드려요.
            </p>
          </div>
          <ApplicationForm />
        </div>
      </div>

      {/* 모바일·태블릿: 폼 아래에 일러스트 */}
      <div className="lg:hidden">
        <HeroVisual />
      </div>
    </section>
  );
}
