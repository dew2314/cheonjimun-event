import { describe, expect, it } from "vitest";

import { AREA_VALUES, QUESTION_TYPE_VALUES } from "./options";
import { createWeaknessCard } from "./weakness-card";

describe("createWeaknessCard", () => {
  const combinations = AREA_VALUES.flatMap((area) =>
    QUESTION_TYPE_VALUES.map((type) => [area, type] as const),
  );

  it.each(combinations)("%s × %s 조합의 카드를 만든다", (area, type) => {
    const card = createWeaknessCard(area, type);

    expect(card.area.value).toBe(area);
    expect(card.questionType.value).toBe(type);
    expect(card.title).not.toBe("");
    expect(card.diagnosis).not.toBe("");
    expect(card.tips).toHaveLength(2);
  });

  it("같은 입력에는 항상 같은 카드를 만든다", () => {
    expect(createWeaknessCard("social", "detail")).toEqual(
      createWeaknessCard("social", "detail"),
    );
  });
});
