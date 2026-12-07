import type { CSSProperties } from "react";

/**
 * <Reveal> 안에서 화면에 들어올 때 재생되는 애니메이션 클래스.
 * 시작 전에는 숨겨 두고, 모션 줄이기 설정에서는 처음부터 완성된 상태로 보인다.
 */
export const RISE_ON_SHOW = "motion-safe:opacity-0 motion-safe:group-data-shown:animate-rise-in";
/** 글자가 있는 요소용: 등장 중에도 불투명하게 유지해 명도 대비를 지킨다. */
export const UNVEIL_ON_SHOW =
  "motion-safe:[clip-path:inset(0_0_100%_0)] motion-safe:group-data-shown:animate-unveil";
export const POP_ON_SHOW = "motion-safe:opacity-0 motion-safe:group-data-shown:animate-pop-in";

export const animationDelay = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` });
