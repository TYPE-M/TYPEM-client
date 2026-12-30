import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { loadResult } from "./load-result";

const majors = vi.hoisted(() => ({ getMajor: vi.fn() }));
const results = vi.hoisted(() => ({ getResult: vi.fn() }));
vi.mock("server-only", () => ({}));
vi.mock("@/lib/api/majors", () => majors);
vi.mock("@/lib/api/results", () => results);

const result = { resultId: "r", top: [{ majorId: "ai" }, { majorId: "iot" }] };

beforeEach(() => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  results.getResult.mockResolvedValue(result);
  majors.getMajor.mockImplementation(async (majorId: string) => ({ majorId }));
});

afterEach(() => {
  vi.restoreAllMocks();
});

it("결과와 1순위 전공을 함께 준다", async () => {
  await expect(loadResult("r")).resolves.toEqual({
    result,
    major: { majorId: "ai" },
  });
});

it("없는 결과면 null을 준다", async () => {
  results.getResult.mockResolvedValue(null);
  await expect(loadResult("gone")).resolves.toBeNull();
});

it("1순위 전공을 찾지 못하면 failed를 준다", async () => {
  majors.getMajor.mockResolvedValue(null);
  await expect(loadResult("r")).resolves.toBe("failed");
});

it("서버가 응답하지 않으면 failed를 준다", async () => {
  results.getResult.mockRejectedValue(new Error("down"));
  await expect(loadResult("r")).resolves.toBe("failed");
});
