import { describe, expect, it } from "vitest";
import type { TestState } from "@/lib/api/types";
import {
  findNext,
  findPrevious,
  hasRepeatedAnswers,
  recordAnswer,
  type AnsweredQuestion,
} from "./history";

function item(
  id: number,
  number: number,
  phase: "TYPE" | "MAJOR" = "TYPE",
): AnsweredQuestion {
  return { id, number, phase, text: `문항 ${id}`, answer: 3 };
}

function state(overrides: Partial<TestState> = {}): TestState {
  return {
    phase: "TYPE",
    progress: { answered: 3, total: 12 },
    question: { id: 99, text: "다음", source: "BANK" },
    finished: false,
    ...overrides,
  };
}

describe("recordAnswer", () => {
  it("이미 답한 문항이면 순서를 지키면서 답만 바꾼다", () => {
    const history = [item(1, 1), item(2, 2)];
    const changed = recordAnswer(history, { ...item(1, 1), answer: 5 });
    expect(changed.map(({ id, answer }) => [id, answer])).toEqual([
      [1, 5],
      [2, 3],
    ]);
  });
});

describe("hasRepeatedAnswers", () => {
  const same = (count: number, phase: "TYPE" | "MAJOR" = "TYPE") =>
    Array.from({ length: count }, (_, i) =>
      item(phase === "TYPE" ? i : 100 + i, i + 1, phase),
    );

  it("같은 답이 10번 이어질 때만 알린다", () => {
    expect(hasRepeatedAnswers(same(9))).toBe(false);
    expect(hasRepeatedAnswers(same(10))).toBe(true);
  });

  it("중간에 다른 답을 고르면 처음부터 다시 센다", () => {
    const history = same(12).map((answered, i) =>
      i === 6 ? { ...answered, answer: 5 as const } : answered,
    );
    expect(hasRepeatedAnswers(history)).toBe(false);
  });

  it("성향 분석에서 세부 분석으로 이어진 답도 센다", () => {
    const typeAnswers = same(12).map((answered, i): AnsweredQuestion => {
      if (i === 0) return { ...answered, answer: 1 };
      return i <= 4 ? { ...answered, answer: 2 } : answered;
    });
    const history = [...same(3, "MAJOR"), ...typeAnswers];
    expect(hasRepeatedAnswers(history)).toBe(true);
  });
});

describe("findPrevious", () => {
  it("바로 앞 문항을 준다", () => {
    expect(findPrevious([item(1, 1), item(2, 2)], "TYPE", 3)?.id).toBe(2);
    expect(findPrevious([item(1, 1), item(2, 2)], "TYPE", 1)).toBeUndefined();
  });

  it("세부 분석에서는 성향 문항으로 돌아가지 않는다", () => {
    const history = [item(1, 1), item(2, 2)];
    expect(findPrevious(history, "MAJOR", 1)).toBeUndefined();
  });
});

describe("findNext", () => {
  const first = item(1, 1);
  const last = item(3, 3);
  const history = [first, item(2, 2), last];

  it("답을 바꾸면 다음에 답했던 문항으로 간다", () => {
    expect(findNext(history, first, state())?.id).toBe(2);
  });

  it("마지막으로 답한 문항이면 서버가 준 문항으로 돌아간다", () => {
    expect(findNext(history, last, state())).toBeUndefined();
  });

  it("답을 바꿔서 단계가 넘어가거나 검사가 끝나면 지난 문항을 더 보여주지 않는다", () => {
    expect(findNext(history, first, state({ phase: "MAJOR" }))).toBeUndefined();
    expect(findNext(history, first, state({ finished: true }))).toBeUndefined();
  });
});
