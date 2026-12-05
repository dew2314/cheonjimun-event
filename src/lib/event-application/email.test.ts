import { describe, expect, it } from "vitest";

import { composeEmail, isPresetDomain, splitEmailInput } from "./email";

describe("splitEmailInput", () => {
  it("@가 없으면 아이디만 반환한다", () => {
    expect(splitEmailInput("reader01")).toEqual({ local: "reader01", domain: null });
  });

  it("전체 주소가 들어오면 아이디와 도메인으로 나눈다", () => {
    expect(splitEmailInput("reader01@Gmail.com ")).toEqual({
      local: "reader01",
      domain: "gmail.com",
    });
  });

  it("@ 뒤가 비어 있으면 도메인은 빈 문자열이다", () => {
    expect(splitEmailInput("reader01@")).toEqual({ local: "reader01", domain: "" });
  });
});

describe("composeEmail", () => {
  it("아이디와 도메인을 합친다", () => {
    expect(composeEmail("reader01", "naver.com")).toBe("reader01@naver.com");
  });

  it("아이디가 비어 있으면 미입력으로 본다", () => {
    expect(composeEmail("", "naver.com")).toBe("");
  });

  it("도메인을 고르지 않으면 형식 검증에서 걸리도록 @까지만 만든다", () => {
    expect(composeEmail("reader01", "")).toBe("reader01@");
  });
});

describe("isPresetDomain", () => {
  it("목록에 있는 도메인인지 확인한다", () => {
    expect(isPresetDomain("kakao.com")).toBe(true);
    expect(isPresetDomain("example.com")).toBe(false);
  });
});
