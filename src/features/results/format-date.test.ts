import { expect, it } from "vitest";
import { formatDate } from "./format-date";

it("자정 무렵에 끝낸 검사도 서버가 준 날짜 그대로 보여준다", () => {
  expect(formatDate("2026-12-23T00:10:05.123456")).toBe("2026.12.23");
  expect(formatDate("2026-12-23T23:59:59")).toBe("2026.12.23");
});
