import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { readFinishedResults, rememberResult } from "./finished-results";
import { loadReason } from "./load-reason";

const cookieStore = vi.hoisted(() => new Map<string, string>());
const viewer = vi.hoisted(() => ({ getViewer: vi.fn() }));

vi.mock("server-only", () => ({}));
vi.mock("@/lib/auth/viewer", () => viewer);
vi.mock("next/headers", () => ({
  cookies: async () => ({
    get: (name: string) =>
      cookieStore.has(name) ? { value: cookieStore.get(name) } : undefined,
    set: (name: string, value: string) => cookieStore.set(name, value),
  }),
}));

const fetchMock = vi.fn<typeof fetch>();

beforeEach(() => {
  vi.stubEnv("API_BASE_URL", "http://api.test");
  vi.stubGlobal("fetch", fetchMock);
  vi.spyOn(console, "error").mockImplementation(() => {});
  viewer.getViewer.mockResolvedValue(null);
  // 서버는 testId를 알거나 토큰을 보낸 사람에게만 이유를 준다.
  fetchMock.mockImplementation(async (url, init) => {
    const { pathname } = new URL(url as string);
    const reason =
      pathname.endsWith("/complete") ||
      new Headers(init?.headers).get("Authorization") === "Bearer access"
        ? pathname
        : null;
    return Response.json({ reason });
  });
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  fetchMock.mockReset();
  cookieStore.clear();
  viewer.getViewer.mockReset();
});

function logIn(results: { resultId: string }[] | "failed") {
  cookieStore.set("typem_access", "access");
  viewer.getViewer.mockResolvedValue({ results });
}

it("링크만 받은 사람에게는 이유를 주지 않는다", async () => {
  await rememberResult("mine", "my-test");
  await expect(loadReason("friend")).resolves.toBe("hidden");
  expect(fetchMock).not.toHaveBeenCalled();
});

it("로그인하지 않아도 이 브라우저에서 끝낸 결과는 testId로 이유를 받는다", async () => {
  await rememberResult("first", "test-1");
  await rememberResult("second", "test-2");
  await expect(loadReason("first")).resolves.toEqual({
    text: "/api/v1/tests/test-1/complete",
  });
  await expect(loadReason("second")).resolves.toEqual({
    text: "/api/v1/tests/test-2/complete",
  });
});

it("다른 기기에서 검사했어도 로그인하면 토큰으로 이유를 받는다", async () => {
  logIn([{ resultId: "account" }]);
  await expect(loadReason("account")).resolves.toEqual({
    text: "/api/v1/results/account",
  });
  await expect(loadReason("friend")).resolves.toBe("hidden");
});

it("testId 없이 저장한 예전 쿠키로는 이유를 주지 않는다", async () => {
  cookieStore.set("typem_result", "old");
  await expect(loadReason("old")).resolves.toBe("hidden");
});

it("서버 오류는 남의 결과와 구분한다", async () => {
  logIn("failed");
  await expect(loadReason("account")).resolves.toBe("failed");

  await rememberResult("mine", "my-test");
  fetchMock.mockResolvedValue(new Response(null, { status: 500 }));
  await expect(loadReason("mine")).resolves.toBe("failed");
});

it("최근에 끝낸 20개만 기억한다", async () => {
  for (let i = 1; i <= 21; i++) await rememberResult(`r${i}`, `t${i}`);
  await rememberResult("r2", "t2");
  const results = await readFinishedResults();
  expect(results).toHaveLength(20);
  expect(results[0]).toEqual({ resultId: "r3", testId: "t3" });
  expect(results.at(-1)).toEqual({ resultId: "r2", testId: "t2" });
});
