"use client";

import { useSyncExternalStore } from "react";

import { EVENT, getEventStatus } from "@/lib/event";

const noopSubscribe = () => () => {};

/**
 * 마감 D-day 배지.
 * 페이지는 빌드 시 정적으로 만들어지므로, 날짜 계산은 브라우저에서만 한다.
 * (서버 렌더링 결과에는 기간만 표시하고, 하이드레이션 후 D-day로 바뀐다)
 */
export function DdayBadge({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const now = useSyncExternalStore(
    noopSubscribe,
    () => Math.floor(Date.now() / 60_000), // 분 단위로 고정해 렌더마다 값이 바뀌지 않도록
    () => null,
  );

  const label = (() => {
    if (now === null) return `${EVENT.periodLabel} 진행`;
    const status = getEventStatus(new Date(now * 60_000));
    if (status.phase === "upcoming") return "곧 시작해요";
    if (status.phase === "closed") return "이벤트가 종료됐어요";
    return status.daysLeft === 0 ? "오늘 마감" : `마감까지 D-${status.daysLeft}`;
  })();

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[13px] font-semibold text-white ${
        tone === "dark" ? "bg-ink" : "bg-white/10 ring-1 ring-white/20"
      }`}
    >
      <span className="size-1.5 rounded-full bg-accent-400" aria-hidden />
      {label}
    </span>
  );
}
