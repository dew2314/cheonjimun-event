import { BrandIcon } from "./brand-icon";
import { DdayBadge } from "./dday-badge";

export function FinalCta() {
  return (
    <section aria-labelledby="final-cta-title" className="pb-20 sm:pb-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-[32px] bg-ink px-6 py-14 text-center sm:px-12 sm:py-16">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 left-1/2 size-[420px] -translate-x-1/2 rounded-full bg-brand-500/40 blur-[100px]"
          />
          <div className="relative">
            <BrandIcon className="mx-auto mb-6 size-14 rotate-[-6deg] rounded-2xl shadow-float" />
            <DdayBadge tone="light" />
            <h2
              id="final-cta-title"
              className="mt-5 text-[28px] leading-[1.3] font-extrabold tracking-[-0.02em] text-white sm:text-[36px]"
            >
              다음 모의고사 전에,
              <br />내 약점부터 확인해 보세요
            </h2>
            <p className="mt-3 text-[16px] text-white/70">신청은 1분이면 끝나요.</p>
            <a
              href="#apply"
              className="group mt-8 inline-flex h-14 items-center gap-2 rounded-2xl bg-accent-400 px-7 text-[16px] font-bold text-ink transition-[background-color,transform] hover:bg-[#ffd359] focus-visible:ring-4 focus-visible:ring-accent-400/40 focus-visible:outline-none active:scale-[0.99]"
            >
              지금 신청하기
              <svg
                viewBox="0 0 20 20"
                className="size-5 transition-transform group-hover:-translate-y-0.5"
                fill="none"
                aria-hidden
              >
                <path
                  d="M10 16V4m0 0L5.5 8.5M10 4l4.5 4.5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
