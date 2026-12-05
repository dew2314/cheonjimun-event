import type { CSSProperties } from "react";

/**
 * 히어로 일러스트: 지문을 읽는 시선이 순서대로 찍히고, 되돌아 읽은 경로가 그려진 뒤
 * 그 결과로 약점 카드가 나오는 장면을 한 번 재생한다. (부모 <Reveal>이 화면에 들어올 때 시작)
 */
const FIXATIONS = [
  { cx: 96, cy: 50, r: 7, delay: 200 },
  { cx: 236, cy: 90, r: 14, delay: 500 },
  { cx: 372, cy: 90, r: 9, delay: 800 },
  { cx: 150, cy: 130, r: 6, delay: 2100 },
];

const REGRESSION_PATH = "M372 90 C 320 20, 180 20, 118 48";

const hiddenUntilShown = "motion-safe:opacity-0";
const delay = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` });

export function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[540px] lg:mx-0 pb-14 sm:pb-10" aria-hidden>
      <div className="relative rounded-[28px] border border-line bg-white p-5 shadow-card sm:p-7">
        <div className="mb-4 flex items-center justify-between">
          <span className="text-[13px] font-semibold text-ink-muted">과학·기술 지문 · 3문단</span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-600">
            <span className="relative flex size-1.5">
              <span className="absolute inset-0 rounded-full bg-brand-500 motion-safe:animate-ping motion-safe:[animation-iteration-count:3]" />
              <span className="relative size-1.5 rounded-full bg-brand-500" />
            </span>
            시선 기록 중
          </span>
        </div>

        <svg viewBox="0 0 480 240" className="w-full overflow-visible">
          <defs>
            <marker
              id="gaze-arrow"
              viewBox="0 0 10 10"
              refX="5"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M0 0 10 5 0 10z" fill="var(--color-brand-500)" />
            </marker>
            {/* 점선 경로를 선 하나가 그려지듯 드러내기 위한 마스크 */}
            <mask
              id="gaze-path-mask"
              maskUnits="userSpaceOnUse"
              x="0"
              y="0"
              width="480"
              height="240"
            >
              <path
                d={REGRESSION_PATH}
                fill="none"
                stroke="#fff"
                strokeWidth="24"
                pathLength={1}
                strokeDasharray="1"
                className="motion-safe:[stroke-dashoffset:1] motion-safe:group-data-shown:animate-draw"
                style={delay(1100)}
              />
            </mask>
          </defs>

          {[
            [0, 440],
            [40, 400],
            [80, 452],
            [120, 380],
            [160, 430],
            [200, 300],
          ].map(([y, w]) => (
            <rect key={y} x="0" y={y + 4} width={w} height="12" rx="6" fill="#ebe8f3" />
          ))}

          <rect
            x="0"
            y="84"
            width="452"
            height="12"
            rx="6"
            fill="var(--color-brand-200)"
            className="origin-left [transform-box:fill-box] motion-safe:scale-x-0 motion-safe:group-data-shown:animate-grow-x"
            style={delay(600)}
          />

          <path
            d={REGRESSION_PATH}
            fill="none"
            stroke="var(--color-brand-500)"
            strokeWidth="2.5"
            strokeDasharray="6 6"
            strokeLinecap="round"
            mask="url(#gaze-path-mask)"
          />
          {/* 화살촉은 마스크에 잘리지 않도록 따로 두고, 경로가 다 그려진 뒤 나타낸다 */}
          <path
            d="M128 43.5 118 48"
            strokeWidth="2.5"
            fill="none"
            stroke="none"
            markerEnd="url(#gaze-arrow)"
            className={`${hiddenUntilShown} motion-safe:group-data-shown:animate-rise-in`}
            style={delay(1900)}
          />

          {FIXATIONS.map((f) => (
            <g
              key={`${f.cx}-${f.cy}`}
              className={`origin-center [transform-box:fill-box] ${hiddenUntilShown} motion-safe:group-data-shown:animate-pop-in`}
              style={delay(f.delay)}
            >
              <circle
                cx={f.cx}
                cy={f.cy}
                r={f.r + 6}
                fill="var(--color-accent-400)"
                opacity="0.25"
              />
              <circle
                cx={f.cx}
                cy={f.cy}
                r={f.r}
                fill="var(--color-accent-400)"
                stroke="#fff"
                strokeWidth="2.5"
              />
            </g>
          ))}
        </svg>

        <span
          className={`absolute top-[30%] right-4 rounded-lg bg-ink px-2.5 py-1.5 text-xs font-semibold text-white shadow-float sm:top-[34%] sm:right-6 ${hiddenUntilShown} motion-safe:group-data-shown:animate-rise-in`}
          style={delay(1900)}
        >
          되돌아 읽기 3회
        </span>
        <span
          className={`absolute top-[64%] left-[34%] rounded-lg bg-white px-2.5 py-1.5 text-xs font-semibold text-ink shadow-float ring-1 ring-line ${hiddenUntilShown} motion-safe:group-data-shown:animate-rise-in`}
          style={delay(2300)}
        >
          이 문장에서 <b className="text-brand-600">4.2초</b> 머묾
        </span>
      </div>

      <div
        className={`absolute right-2 -bottom-2 w-[min(68%,260px)] sm:-right-6 sm:-bottom-4 ${hiddenUntilShown} motion-safe:group-data-shown:animate-rise-in`}
        style={delay(2700)}
      >
        <div className="rotate-[3deg] rounded-2xl border border-brand-200 bg-white p-4 shadow-float">
          <div className="flex items-center gap-1.5">
            <span className="rounded-md bg-accent-400 px-1.5 py-0.5 text-[11px] font-bold text-ink">
              MY 약점 카드
            </span>
            <span className="text-[11px] font-semibold text-ink-muted">추론 · 과학·기술</span>
          </div>
          <p className="mt-2 text-[15px] leading-snug font-bold text-ink">
            지문 밖으로 한 걸음 더 나가는 타입
          </p>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-brand-100">
            <div
              className="h-full w-[72%] origin-left rounded-full bg-brand-500 motion-safe:scale-x-0 motion-safe:group-data-shown:animate-grow-x"
              style={delay(3000)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
