import { expect, it } from "vitest";
import { point, RADIUS, toPoints } from "./radar-points";

it("첫 축은 가운데에서 바로 위에 놓는다", () => {
  const { x, y } = point(0, 5, RADIUS);
  expect(x).toBeCloseTo(0);
  expect(y).toBeCloseTo(-RADIUS);
});

it("축을 시계 방향으로 같은 간격으로 돌린다", () => {
  expect(toPoints([10, 10, 10, 10])).toBe(
    "0.0,-10.0 10.0,0.0 0.0,10.0 -10.0,0.0",
  );
});

it("점수가 낮은 축은 가운데에 가깝게 놓는다", () => {
  expect(toPoints([0, 50])).toBe("0.0,0.0 0.0,50.0");
});
