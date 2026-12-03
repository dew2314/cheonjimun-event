import { describe, expect, it } from "vitest";

import { POST } from "./route";

/**
 * 실제 라우트에 핸들러와 저장소가 연결되어 있는지만 확인하는 연결 테스트.
 * 세부 동작은 handler.test.ts에서 검증한다.
 */
describe("app/api/event-applications/route", () => {
  it("POST가 신청을 받아 201을 반환하고, 같은 이메일은 409를 반환한다", async () => {
    const request = () =>
      new Request("http://localhost/api/event-applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nickname: "라우트테스트",
          email: "route-test@example.com",
          area: "humanities",
          questionType: "main-idea",
          agreedToPrivacy: true,
        }),
      });

    expect((await POST(request())).status).toBe(201);
    expect((await POST(request())).status).toBe(409);
  });
});
