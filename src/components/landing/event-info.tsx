import { EVENT } from "@/lib/event";

import { SectionHeading } from "./section-heading";

const STEPS = [
  {
    title: "신청 폼 작성",
    description: "닉네임, 이메일과 자주 틀리는 영역·문항 유형을 골라요.",
  },
  {
    title: "약점 카드 바로 확인",
    description: "신청하자마자 왜 틀리는지와 읽기 팁이 담긴 카드를 받아요.",
  },
  {
    title: "앱에서 시선 리포트",
    description: "천지문 앱으로 지문을 읽으며 내 시선이 머문 곳을 확인해요.",
  },
];

const DETAILS = [
  { label: "기간", value: EVENT.periodFullLabel },
  { label: "대상", value: `비문학이 막막한 ${EVENT.target} 수험생` },
  { label: "혜택", value: "참여자 전원 나만의 약점 카드 즉시 발급" },
];

const NOTICES = [
  "이메일 1개당 1회만 신청할 수 있어요.",
  "입력한 정보는 이벤트 안내에만 사용하고, 종료 후 파기해요.",
  "이벤트 일정과 내용은 사정에 따라 바뀔 수 있어요.",
];

export function EventInfo() {
  return (
    <section
      id="event-info"
      aria-labelledby="event-info-title"
      className="scroll-mt-4 pt-8 pb-24 sm:pt-12 sm:pb-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          id="event-info-title"
          eyebrow="이벤트 안내"
          title="신청 전, 이것만 확인하세요"
        />

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          {/* 참여 방법 */}
          <div className="rounded-[28px] border border-line bg-white p-6 shadow-card sm:p-8">
            <h3 className="text-[18px] font-bold text-ink">참여 방법</h3>
            <ol className="mt-6 space-y-6">
              {STEPS.map((step, index) => (
                <li key={step.title} className="relative flex gap-4">
                  {index < STEPS.length - 1 && (
                    <span
                      aria-hidden
                      className="absolute top-10 bottom-[-20px] left-[19px] w-0.5 rounded-full bg-brand-100"
                    />
                  )}
                  <span className="relative flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-600 text-[15px] font-bold text-white">
                    {index + 1}
                  </span>
                  <div className="pt-1.5">
                    <p className="text-[16px] font-bold text-ink">{step.title}</p>
                    <p className="mt-1 text-[15px] leading-relaxed text-ink-muted">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* 이벤트 정보 */}
          <div className="flex flex-col rounded-[28px] bg-brand-50 p-6 sm:p-8">
            <h3 className="text-[18px] font-bold text-ink">이벤트 정보</h3>
            <dl className="mt-5 divide-y divide-brand-100">
              {DETAILS.map((item) => (
                <div key={item.label} className="flex gap-4 py-3.5 first:pt-0">
                  <dt className="w-10 shrink-0 text-[14px] font-semibold text-brand-600">
                    {item.label}
                  </dt>
                  <dd className="text-[15px] font-medium text-ink">{item.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 rounded-2xl bg-white/80 p-4 lg:mt-auto">
              <p className="text-[13px] font-bold text-ink">유의사항</p>
              <ul className="mt-2 space-y-1.5">
                {NOTICES.map((notice) => (
                  <li
                    key={notice}
                    className="flex gap-2 text-[13px] leading-relaxed text-ink-muted before:mt-2 before:size-1 before:shrink-0 before:rounded-full before:bg-ink-subtle"
                  >
                    {notice}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
