import { expect, it } from "vitest";
import { fitLines } from "./fit-lines";

const BOX = { width: 34, maxLines: 8 };

function total(paragraphs: { lines: number }[]) {
  return paragraphs.reduce((sum, { lines }) => sum + lines, 0);
}

it("짧은 글은 그대로 둔다", () => {
  expect(fitLines("첫 줄\n둘째 줄", BOX)).toEqual([
    { text: "첫 줄", lines: 1 },
    { text: "둘째 줄", lines: 1 },
  ]);
});

it("관리자가 넣을 수 있는 가장 긴 글도 정한 줄 수를 넘지 않는다", () => {
  const sentence = "이 전공은 정말 재미있어요. ";
  const longest = sentence.repeat(2000).slice(0, 21845);
  expect(total(fitLines(longest, BOX))).toBe(8);
  expect(total(fitLines("줄\n".repeat(10000), BOX))).toBe(8);
});

it("뒤의 문단을 뺐으면 마지막에 말줄임표를 붙인다", () => {
  const fitted = fitLines("줄\n".repeat(20), BOX);
  expect(fitted).toHaveLength(8);
  expect(fitted.at(-1)!.text).toBe("줄…");
});

it("띄어쓰기가 없는 글도 줄을 바꿀 수 있게 나눈다", () => {
  const fitted = fitLines("가".repeat(21845), BOX);
  expect(total(fitted)).toBe(8);
  const words = fitted.flatMap(({ text }) => text.split(" "));
  expect(Math.max(...words.map((word) => word.length))).toBe(30);
});
