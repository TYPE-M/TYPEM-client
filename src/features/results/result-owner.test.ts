import { afterEach, expect, it, vi } from "vitest";
import { readFinishedResults, rememberResult } from "./finished-results";
import { isMyResult } from "./result-owner";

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

afterEach(() => {
  cookieStore.clear();
  viewer.getViewer.mockReset();
});

it("링크만 받은 사람의 결과로 보지 않는다", async () => {
  viewer.getViewer.mockResolvedValue(null);
  await rememberResult("mine");
  await expect(isMyResult("friend")).resolves.toBe(false);
});

it("로그인하지 않아도 이 브라우저에서 끝낸 결과는 내 결과다", async () => {
  viewer.getViewer.mockResolvedValue(null);
  await rememberResult("first");
  await rememberResult("second");
  await expect(isMyResult("first")).resolves.toBe(true);
  await expect(isMyResult("second")).resolves.toBe(true);
});

it("전에 하나만 저장한 쿠키도 읽는다", async () => {
  cookieStore.set("typem_result", "old");
  await expect(isMyResult("old")).resolves.toBe(true);
});

it("다른 기기에서 검사했어도 로그인하면 내 결과다", async () => {
  viewer.getViewer.mockResolvedValue({ results: [{ resultId: "account" }] });
  await expect(isMyResult("account")).resolves.toBe(true);
  await expect(isMyResult("friend")).resolves.toBe(false);
});

it("결과 목록을 불러오지 못하면 남의 결과와 구분한다", async () => {
  viewer.getViewer.mockResolvedValue({ results: "failed" });
  await expect(isMyResult("account")).resolves.toBe("failed");
});

it("최근에 끝낸 20개만 기억한다", async () => {
  for (let i = 1; i <= 21; i++) await rememberResult(`r${i}`);
  await rememberResult("r2");
  const ids = await readFinishedResults();
  expect(ids).toHaveLength(20);
  expect(ids[0]).toBe("r3");
  expect(ids.at(-1)).toBe("r2");
});
