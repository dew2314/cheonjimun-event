import { describe, expect, it } from "vitest";

import { getEventStatus } from "./event";

describe("getEventStatus", () => {
  it.each([
    ["시작 전", "2026-11-30T23:59:59+09:00", { phase: "upcoming" }],
    ["시작 당일", "2026-12-01T00:00:00+09:00", { phase: "open", daysLeft: 30 }],
    ["진행 중", "2026-12-03T10:00:00+09:00", { phase: "open", daysLeft: 28 }],
    ["UTC로는 12/29지만 한국 날짜(12/30) 기준으로 센다", "2026-12-29T15:30:00Z", { phase: "open", daysLeft: 1 }],
    ["마감 당일", "2026-12-31T23:00:00+09:00", { phase: "open", daysLeft: 0 }],
    ["마감 후", "2027-01-01T00:00:00+09:00", { phase: "closed" }],
  ])("%s", (_, now, expected) => {
    expect(getEventStatus(new Date(now))).toEqual(expected);
  });
});
