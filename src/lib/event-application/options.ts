/**
 * 신청 폼의 선택지. 서버 검증·약점 카드 생성·폼 UI가 모두 이 목록을 기준으로 동작한다.
 */

export const AREAS = [
  { value: "humanities", label: "인문·예술" },
  { value: "social", label: "사회·경제" },
  { value: "science", label: "과학·기술" },
  { value: "integrated", label: "주제 통합" },
] as const;

export const QUESTION_TYPES = [
  { value: "detail", label: "세부 정보 확인" },
  { value: "main-idea", label: "핵심 내용 파악" },
  { value: "inference", label: "추론" },
  { value: "application", label: "<보기> 적용" },
  { value: "structure", label: "글의 구조 파악" },
] as const;

export type Area = (typeof AREAS)[number]["value"];
export type QuestionType = (typeof QUESTION_TYPES)[number]["value"];

export const AREA_VALUES = AREAS.map((a) => a.value) as [Area, ...Area[]];
export const QUESTION_TYPE_VALUES = QUESTION_TYPES.map((q) => q.value) as [
  QuestionType,
  ...QuestionType[],
];

export function areaLabel(area: Area): string {
  return AREAS.find((a) => a.value === area)!.label;
}

export function questionTypeLabel(type: QuestionType): string {
  return QUESTION_TYPES.find((q) => q.value === type)!.label;
}
