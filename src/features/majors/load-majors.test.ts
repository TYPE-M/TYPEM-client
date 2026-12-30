import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { loadMajor, loadMajors, loadMajorsByIds } from "./load-majors";

const api = vi.hoisted(() => ({ getMajor: vi.fn(), getMajors: vi.fn() }));
vi.mock("server-only", () => ({}));
vi.mock("next/server", () => ({ connection: vi.fn() }));
vi.mock("@/lib/api/majors", () => api);

const backend = { majorId: "backend", name: "백엔드" };
const ai = { majorId: "ai", name: "AI" };

beforeEach(() => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  api.getMajors.mockResolvedValue([backend, ai]);
  api.getMajor.mockImplementation(
    async (id: string) =>
      [backend, ai].find(({ majorId }) => majorId === id) ?? null,
  );
});

afterEach(() => {
  vi.restoreAllMocks();
});

it("전공 목록을 짧은 이름으로 준다", async () => {
  const majors = await loadMajors();
  expect(majors?.map(({ name }) => name)).toEqual(["Backend", "AI"]);
});

it("서버가 응답하지 않으면 던지지 않고 null을 준다", async () => {
  api.getMajors.mockRejectedValue(new Error("down"));
  await expect(loadMajors()).resolves.toBeNull();
});

it("고른 전공을 고른 순서대로 주고, 없는 전공은 뺀다", async () => {
  const majors = await loadMajorsByIds(["ai", "gone", "backend"]);
  expect(majors?.map(({ majorId }) => majorId)).toEqual(["ai", "backend"]);
});

it("없는 전공과 서버 오류를 구분한다", async () => {
  await expect(loadMajor("gone")).resolves.toBeNull();
  api.getMajor.mockRejectedValue(new Error("down"));
  await expect(loadMajor("ai")).resolves.toBe("failed");
});
