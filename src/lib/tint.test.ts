import { expect, it } from "vitest";
import { tint } from "./tint";

it("0%면 흰색, 100%면 원래 색이다", () => {
  expect(tint("#336699", 0)).toBe("rgb(255, 255, 255)");
  expect(tint("#336699", 100)).toBe("rgb(51, 102, 153)");
});

it("섞는 비율만큼 흰색에 가까워진다", () => {
  expect(tint("#000000", 25)).toBe("rgb(191, 191, 191)");
});
