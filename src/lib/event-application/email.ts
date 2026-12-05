/** 이메일 입력칸의 도메인 선택지 */
export const EMAIL_DOMAINS = [
  "naver.com",
  "gmail.com",
  "daum.net",
  "hanmail.net",
  "kakao.com",
  "nate.com",
] as const;

export function isPresetDomain(domain: string): boolean {
  return (EMAIL_DOMAINS as readonly string[]).includes(domain);
}

/**
 * 아이디 칸에 들어온 값을 아이디와 도메인으로 나눈다.
 * 자동완성·붙여넣기로 전체 주소가 들어온 경우를 위한 것으로, "@"가 없으면 domain은 null이다.
 */
export function splitEmailInput(raw: string): { local: string; domain: string | null } {
  const at = raw.indexOf("@");
  if (at === -1) return { local: raw, domain: null };
  return {
    local: raw.slice(0, at),
    domain: raw
      .slice(at + 1)
      .trim()
      .toLowerCase(),
  };
}

/** 아이디가 비어 있으면 미입력("")으로 본다. 도메인만 고른 상태에서 형식 오류가 뜨지 않게 하기 위함이다. */
export function composeEmail(local: string, domain: string): string {
  return local ? `${local}@${domain.trim()}` : "";
}
