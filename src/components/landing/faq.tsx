import { EVENT } from "@/lib/event";

import { SectionHeading } from "./section-heading";

const FAQS = [
  {
    question: "누가 참여할 수 있나요?",
    answer: `비문학 공부를 하는 ${EVENT.target} 수험생이라면 누구나 참여할 수 있어요. 이메일 1개당 1번 신청할 수 있어요.`,
  },
  {
    question: "약점 카드는 어떻게 만들어지나요?",
    answer:
      "신청할 때 고른 영역과 문항 유형 조합에 맞춰, 왜 틀리는지에 대한 진단과 바로 써먹을 읽기 팁 2가지를 담아요. 신청 직후 화면에서 바로 확인할 수 있어요.",
  },
  {
    question: "시선추적에 별도 장비가 필요한가요?",
    answer: "아니요. 천지문 앱에서 스마트폰 전면 카메라만으로 지문을 읽는 동안의 시선을 기록해요.",
  },
  {
    question: "입력한 정보는 어떻게 관리되나요?",
    answer: "닉네임과 이메일은 이벤트 안내에만 사용하고, 이벤트가 끝나면 지체 없이 파기해요.",
  },
  {
    question: "이벤트 일정이 바뀔 수도 있나요?",
    answer: `현재 기간은 ${EVENT.periodFullLabel}이에요. 사정에 따라 일정과 내용이 바뀌면 이 페이지에서 먼저 알려드려요.`,
  },
];

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-16 py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
        <SectionHeading
          id="faq-title"
          eyebrow="FAQ"
          title="자주 묻는 질문"
          description="참여 전에 많이 궁금해하는 내용을 모았어요."
        />

        <div className="divide-y divide-line border-y border-line">
          {FAQS.map((faq, index) => (
            <details key={faq.question} open={index === 0} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-lg py-5 text-[16px] font-bold text-ink transition-colors hover:text-brand-600 focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:outline-none sm:text-[17px] [&::-webkit-details-marker]:hidden">
                {faq.question}
                <span
                  aria-hidden
                  className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600 transition-transform duration-300 group-open:rotate-45"
                >
                  <svg viewBox="0 0 16 16" className="size-4" fill="none">
                    <path
                      d="M8 3v10M3 8h10"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </summary>
              <p className="pr-12 pb-6 text-[15px] leading-relaxed text-ink-muted motion-safe:animate-rise-in">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
