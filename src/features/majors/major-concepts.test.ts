import { expect, it } from "vitest";
import { MAJOR_CONCEPTS } from "./major-concepts";
import { MAJOR_MAKES } from "./major-makes";

it("모든 전공에 핵심 개념이 있다", () => {
  expect(Object.keys(MAJOR_CONCEPTS).sort()).toEqual(
    Object.keys(MAJOR_MAKES).sort(),
  );
});

it.each(Object.entries(MAJOR_CONCEPTS))(
  "%s의 핵심 개념은 이름이 겹치지 않고 설명이 있다",
  (_, concepts) => {
    expect(concepts.length).toBeGreaterThan(0);
    const names = concepts.map(({ name }) => name);
    expect(new Set(names).size).toBe(names.length);
    for (const { description } of concepts) expect(description).toBeTruthy();
  },
);
