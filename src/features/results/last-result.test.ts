import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { getLastResult } from "./last-result";

const finished = vi.hoisted(() => ({ readFinishedResults: vi.fn() }));
const viewer = vi.hoisted(() => ({ getViewer: vi.fn() }));
const api = vi.hoisted(() => ({ getResult: vi.fn() }));

vi.mock("server-only", () => ({}));
vi.mock("next/server", () => ({ connection: vi.fn() }));
vi.mock("@/lib/auth/viewer", () => viewer);
vi.mock("@/lib/api/results", () => api);
vi.mock("./finished-results", () => finished);

/** 서버에 남아 있는 결과 */
const existing = new Set<string>();

beforeEach(() => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  viewer.getViewer.mockResolvedValue(null);
  // 오래된 순서로 준다.
  finished.readFinishedResults.mockResolvedValue([
    { resultId: "old", testId: "test-old" },
    { resultId: "new", testId: "test-new" },
  ]);
  api.getResult.mockImplementation(async (resultId: string) =>
    existing.has(resultId) ? { resultId } : null,
  );
});

afterEach(() => {
  vi.restoreAllMocks();
  existing.clear();
});

it("로그인하지 않았으면 이 브라우저에서 마지막으로 끝낸 결과를 준다", async () => {
  existing.add("old").add("new");
  await expect(getLastResult()).resolves.toEqual({ resultId: "new" });
});

it("마지막 결과가 삭제됐으면 그 전 결과를 준다", async () => {
  existing.add("old");
  await expect(getLastResult()).resolves.toEqual({ resultId: "old" });
});

it("남은 결과가 없으면 null을 준다", async () => {
  await expect(getLastResult()).resolves.toBeNull();
});

it("로그인했으면 계정의 최근 결과를 준다", async () => {
  existing.add("new").add("mine");
  viewer.getViewer.mockResolvedValue({ results: [{ resultId: "mine" }] });
  await expect(getLastResult()).resolves.toEqual({ resultId: "mine" });
});

it("서버 오류면 null을 준다", async () => {
  api.getResult.mockRejectedValue(new Error("서버 오류"));
  await expect(getLastResult()).resolves.toBeNull();
});
