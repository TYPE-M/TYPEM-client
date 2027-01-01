import { expect, it } from "vitest";
import { findNextTab } from "./tab-keys";

it("화살표로 옆 탭에 가고, 끝에서는 반대쪽 끝으로 돈다", () => {
  expect(findNextTab("ArrowRight", 0, 4)).toBe(1);
  expect(findNextTab("ArrowRight", 3, 4)).toBe(0);
  expect(findNextTab("ArrowLeft", 0, 4)).toBe(3);
});

it("Home과 End로 처음과 마지막 탭에 간다", () => {
  expect(findNextTab("Home", 2, 4)).toBe(0);
  expect(findNextTab("End", 1, 4)).toBe(3);
});

it("다른 키는 그대로 둔다", () => {
  expect(findNextTab("Tab", 1, 4)).toBeNull();
  expect(findNextTab("Enter", 1, 4)).toBeNull();
});
