import { AREAS, QUESTION_TYPES } from "@/lib/event-application/options";
import { type WeaknessCard, createWeaknessCard } from "@/lib/event-application/weakness-card";

import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

const SAMPLES = [
  {
    card: createWeaknessCard("humanities", "main-idea"),
    tilt: "lg:-rotate-3 lg:translate-y-6",
  },
  {
    card: createWeaknessCard("science", "inference"),
    tilt: "lg:-translate-y-2",
  },
  {
    card: createWeaknessCard("social", "application"),
    tilt: "lg:rotate-3 lg:translate-y-6",
  },
];

const COMBINATIONS = AREAS.length * QUESTION_TYPES.length;

export function CardShowcase() {
  return (
    <section aria-labelledby="card-showcase-title" className="overflow-hidden py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          id="card-showcase-title"
          align="center"
          eyebrow="참여 혜택"
          title="신청하면 바로, 이런 카드를 받아요"
          description={`영역 ${AREAS.length}개 × 문항 유형 ${QUESTION_TYPES.length}개, ${COMBINATIONS}가지 조합 중 내 답변에 맞는 진단과 읽기 팁을 담아요.`}
        />

        <ul
          tabIndex={0}
          aria-label="약점 카드 예시"
          className="-mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden px-5 pt-2 pb-6 focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:outline-none sm:-mx-8 sm:px-8 lg:mx-0 lg:mt-16 lg:justify-center lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-10"
        >
          {SAMPLES.map(({ card, tilt }, index) => (
            <li key={card.title} className={`shrink-0 snap-center ${tilt}`}>
              <Reveal delay={index * 120}>
                <SampleCard card={card} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function SampleCard({ card }: { card: WeaknessCard }) {
  return (
    <article className="w-[280px] overflow-hidden rounded-[24px] border border-brand-200 bg-white shadow-float transition-transform duration-300 hover:-translate-y-3 sm:w-[300px]">
      <div className="bg-linear-to-br from-brand-600 to-brand-500 px-5 pt-5 pb-6 text-white">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-md bg-accent-400 px-1.5 py-0.5 text-[11px] font-bold text-ink">
            MY 약점 카드
          </span>
          <span className="text-[11px] font-semibold text-white/80">
            {card.questionType.label} · {card.area.label}
          </span>
        </div>
        <h3 className="mt-3 min-h-[2.75em] text-[18px] leading-snug font-bold">{card.title}</h3>
      </div>
      <div className="px-5 py-5">
        <p className="line-clamp-3 text-[14px] leading-relaxed text-ink-muted">{card.diagnosis}</p>
        <p className="mt-4 text-[12px] font-bold text-ink">오늘부터 이렇게 읽어 보세요</p>
        <p className="mt-1.5 flex gap-2 text-[13px] leading-relaxed text-ink">
          <span className="mt-0.5 flex size-4.5 shrink-0 items-center justify-center rounded-full bg-brand-100 text-[10px] font-bold text-brand-600">
            1
          </span>
          {card.tips[0]}
        </p>
      </div>
    </article>
  );
}
