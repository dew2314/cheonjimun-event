/** 이벤트 기본 정보. 화면 문구와 D-day 계산이 모두 이 값을 기준으로 한다. */
export const EVENT = {
  name: "내 비문학 약점 찾기 챌린지",
  startsAt: new Date("2026-12-01T00:00:00+09:00"),
  endsAt: new Date("2026-12-31T23:59:59+09:00"),
  periodLabel: "12.01 ~ 12.31",
  periodFullLabel: "2026.12.01 ~ 2026.12.31",
  target: "고1 ~ N수",
} as const;

export const APP_STORE_URL =
  "https://play.google.com/store/apps/details?id=camp.visual.cheonjimun";

const DAY_MS = 24 * 60 * 60 * 1000;

export type EventStatus =
  | { phase: "upcoming" }
  | { phase: "open"; daysLeft: number }
  | { phase: "closed" };

export function getEventStatus(now: Date): EventStatus {
  if (now < EVENT.startsAt) return { phase: "upcoming" };
  if (now > EVENT.endsAt) return { phase: "closed" };

  const toKstDay = (d: Date) => Math.floor((d.getTime() + 9 * 60 * 60 * 1000) / DAY_MS);
  return { phase: "open", daysLeft: toKstDay(EVENT.endsAt) - toKstDay(now) };
}
