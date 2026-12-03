import type { WeaknessCard } from "@/lib/event-application/weakness-card";

export function WeaknessCardView({ card }: { card: WeaknessCard }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-brand-200 bg-white motion-safe:animate-pop">
      <div className="bg-linear-to-br from-brand-600 to-brand-500 px-5 py-5 text-white">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="rounded-md bg-accent-400 px-1.5 py-0.5 text-[11px] font-bold text-ink">
            MY 약점 카드
          </span>
          <span className="text-xs font-semibold text-white/80">
            {card.questionType.label} · {card.area.label}
          </span>
        </div>
        <h3 className="mt-2 text-xl leading-snug font-bold">{card.title}</h3>
      </div>

      <div className="space-y-4 px-5 py-5">
        <p className="text-[15px] leading-relaxed text-ink-muted">{card.diagnosis}</p>
        <div>
          <p className="text-[13px] font-bold text-ink">오늘부터 이렇게 읽어 보세요</p>
          <ol className="mt-2 space-y-2">
            {card.tips.map((tip, index) => (
              <li key={tip} className="flex gap-2.5 text-[14px] leading-relaxed text-ink">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-100 text-[11px] font-bold text-brand-600">
                  {index + 1}
                </span>
                {tip}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </article>
  );
}
