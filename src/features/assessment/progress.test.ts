import { expect, it } from "vitest";
import type { TestState } from "@/lib/api/types";
import { formatProgress, getProgress } from "./progress";

function state(progress: TestState["progress"]): TestState {
  return { phase: "TYPE", progress, question: null };
}

it("성향 분석은 전체 문항 수를 쓴다", () => {
  expect(getProgress(state({ answered: 3, total: 12 }))).toEqual({
    current: 3,
    total: 12,
  });
});

it("세부 분석은 전체 문항 수가 없어서 최대 문항 수를 쓴다", () => {
  expect(getProgress(state({ answered: 5, min: 8, max: 15 }))).toEqual({
    current: 5,
    total: 15,
  });
});

it("문항 수를 모르면 답한 만큼을 전체로 본다", () => {
  expect(getProgress(state({ answered: 5 }))).toEqual({ current: 5, total: 5 });
});

it("메뉴에는 답한 수와 전체를 함께 적는다", () => {
  expect(formatProgress({ current: 3, total: 12 })).toBe("3 / 12");
});
