import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { apiFetch, TIMEOUT_MS } from "./client";
import { refresh } from "./auth";
import { getTest, saveAnswer } from "./tests";

vi.mock("server-only", () => ({}));

const timeout = vi.spyOn(AbortSignal, "timeout");

beforeEach(() => {
  vi.stubEnv("API_BASE_URL", "http://api.test");
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  timeout.mockClear();
});

it("서버가 응답하지 않으면 정한 시간 뒤에 실패한다", async () => {
  // 실제 fetch처럼 signal이 끝날 때만 실패한다.
  vi.stubGlobal(
    "fetch",
    (_url: string, { signal }: { signal: AbortSignal }) =>
      new Promise((_, reject) => {
        signal.addEventListener("abort", () => reject(signal.reason));
      }),
  );

  await expect(apiFetch("/majors", { timeoutMs: 10 })).rejects.toMatchObject({
    name: "TimeoutError",
  });
});

it("토큰 갱신은 짧게, 답 저장은 길게 기다린다", async () => {
  vi.stubGlobal("fetch", async () => Response.json({}));

  await getTest("test");
  await refresh("token");
  await saveAnswer("test", 1, 5);
  expect(timeout.mock.calls.flat()).toEqual([
    TIMEOUT_MS.default,
    TIMEOUT_MS.short,
    TIMEOUT_MS.long,
  ]);
  expect(TIMEOUT_MS.short).toBeLessThan(TIMEOUT_MS.default);
  expect(TIMEOUT_MS.long).toBeGreaterThan(TIMEOUT_MS.default);
});
