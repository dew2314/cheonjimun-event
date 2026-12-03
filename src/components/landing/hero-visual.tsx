/**
 * 히어로 일러스트: "시선추적으로 읽기 과정을 보고 → 약점 카드를 받는다"를 한 장면으로 보여준다.
 * - 지문 위에 시선이 머문 지점(원 크기 = 머문 시간)과 되돌아 읽은 경로(점선 화살표)
 * - 그 결과로 받게 되는 약점 카드 미리보기
 */
export function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[540px] pb-14 sm:pb-10" aria-hidden>
      {/* 지문 카드 */}
      <div className="relative rounded-[28px] border border-line bg-white p-5 shadow-card sm:p-7">
        <div className="mb-4 flex items-center justify-between">
          <span className="text-[13px] font-semibold text-ink-muted">과학·기술 지문 · 3문단</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-600">
            <EyeIcon />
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
          </defs>

          {/* 지문 줄 */}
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

          {/* 오래 머문 문장 강조 */}
          <rect x="0" y="84" width="452" height="12" rx="6" fill="var(--color-brand-200)" />

          {/* 되돌아 읽은 경로 */}
          <path
            d="M372 90 C 320 20, 180 20, 118 48"
            fill="none"
            stroke="var(--color-brand-500)"
            strokeWidth="2.5"
            strokeDasharray="6 6"
            strokeLinecap="round"
            markerEnd="url(#gaze-arrow)"
          />

          {/* 시선이 머문 지점 (원이 클수록 오래 머묾) */}
          <Fixation cx={96} cy={50} r={7} />
          <Fixation cx={236} cy={90} r={14} />
          <Fixation cx={372} cy={90} r={9} />
          <Fixation cx={150} cy={130} r={6} />
        </svg>

        {/* 시선 분석 라벨 */}
        <span className="absolute top-[30%] right-4 rounded-lg bg-ink px-2.5 py-1.5 text-xs font-semibold text-white shadow-float sm:top-[34%] sm:right-6">
          되돌아 읽기 3회
        </span>
        <span className="absolute top-[64%] left-[34%] rounded-lg bg-white px-2.5 py-1.5 text-xs font-semibold text-ink shadow-float ring-1 ring-line">
          이 문장에서 <b className="text-brand-600">4.2초</b> 머묾
        </span>
      </div>

      {/* 결과로 받는 약점 카드 */}
      <div className="absolute right-2 -bottom-2 w-[min(68%,260px)] rotate-[3deg] rounded-2xl border border-brand-200 bg-white p-4 shadow-float sm:-right-6 sm:-bottom-4">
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
          <div className="h-full w-[72%] rounded-full bg-brand-500" />
        </div>
      </div>
    </div>
  );
}

function Fixation({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r + 6} fill="var(--color-accent-400)" opacity="0.25" />
      <circle cx={cx} cy={cy} r={r} fill="var(--color-accent-400)" stroke="#fff" strokeWidth="2.5" />
    </g>
  );
}

function EyeIcon() {
  return (
    <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M1.5 8S4 3.5 8 3.5 14.5 8 14.5 8 12 12.5 8 12.5 1.5 8 1.5 8Z" />
      <circle cx="8" cy="8" r="2" />
    </svg>
  );
}
