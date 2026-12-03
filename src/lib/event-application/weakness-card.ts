import {
  type Area,
  type QuestionType,
  areaLabel,
  questionTypeLabel,
} from "./options";

export type WeaknessCard = {
  area: { value: Area; label: string };
  questionType: { value: QuestionType; label: string };
  /** 카드 상단 한 줄 진단 */
  title: string;
  /** 왜 틀리는지에 대한 설명 */
  diagnosis: string;
  /** 바로 써먹을 수 있는 읽기 습관 */
  tips: string[];
};

const BY_QUESTION_TYPE: Record<
  QuestionType,
  { title: string; diagnosis: string; tip: string }
> = {
  detail: {
    title: "읽었다고 생각했는데, 기억이 섞이는 타입",
    diagnosis:
      "지문을 빠르게 훑고 선지와 대조할 때 비슷한 표현을 같은 내용으로 착각하기 쉬워요.",
    tip: "선지의 핵심어를 지문에서 직접 찾아 밑줄로 대조한 뒤에 판단해요.",
  },
  "main-idea": {
    title: "나무는 보는데 숲을 놓치는 타입",
    diagnosis:
      "문장 하나하나는 이해하지만, 문단이 모여 무엇을 말하는지 정리하지 않고 넘어가요.",
    tip: "문단이 끝날 때마다 여백에 한 줄 요약을 적어 글 전체 흐름을 잡아요.",
  },
  inference: {
    title: "지문 밖으로 한 걸음 더 나가는 타입",
    diagnosis:
      "지문이 말하지 않은 내용을 배경지식으로 채워서, 근거가 없는 선지를 고르기 쉬워요.",
    tip: "선지를 고르기 전에 '지문의 어느 문장이 근거인가'를 먼저 짚어요.",
  },
  application: {
    title: "<보기>와 지문을 따로 읽는 타입",
    diagnosis:
      "지문의 원리를 정리하지 않은 채 <보기>로 넘어가서, 둘을 연결하는 데 시간이 오래 걸려요.",
    tip: "<보기>를 읽기 전에 지문의 핵심 원리나 기준을 한 문장으로 정리해 둬요.",
  },
  structure: {
    title: "흐름 대신 문장을 외우는 타입",
    diagnosis:
      "문단 사이의 관계(대조·인과·예시)를 놓쳐서 서술 방식을 묻는 문항에서 흔들려요.",
    tip: "그러나·따라서·예를 들어 같은 연결어에 표시하며 문단 관계를 화살표로 그려요.",
  },
};

const AREA_TIP: Record<Area, string> = {
  humanities: "인문·예술 지문은 사상가나 관점이 바뀌는 지점을 먼저 표시해요.",
  social: "사회·경제 지문은 변수 간 관계(오르면 → 내린다)를 표로 정리해요.",
  science: "과학·기술 지문은 과정·원리를 순서대로 번호를 매겨 따라가요.",
  integrated: "주제 통합 지문은 (가)와 (나)의 공통점과 차이점을 따로 적어요.",
};

export function createWeaknessCard(
  area: Area,
  questionType: QuestionType,
): WeaknessCard {
  const byType = BY_QUESTION_TYPE[questionType];
  return {
    area: { value: area, label: areaLabel(area) },
    questionType: { value: questionType, label: questionTypeLabel(questionType) },
    title: byType.title,
    diagnosis: byType.diagnosis,
    tips: [byType.tip, AREA_TIP[area]],
  };
}
