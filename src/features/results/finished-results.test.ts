import { afterEach, expect, it, vi } from "vitest";
import {
  forgetResult,
  readFinishedResults,
  rememberResult,
} from "./finished-results";

const cookieStore = vi.hoisted(() => new Map<string, string>());

vi.mock("server-only", () => ({}));
vi.mock("next/headers", () => ({
  cookies: async () => ({
    get: (name: string) =>
      cookieStore.has(name) ? { value: cookieStore.get(name) } : undefined,
    set: (name: string, value: string) => cookieStore.set(name, value),
  }),
}));

afterEach(() => cookieStore.clear());

const readIds = async () =>
  (await readFinishedResults()).map(({ resultId }) => resultId);

it("삭제한 결과만 잊는다", async () => {
  await rememberResult("a", "test-a");
  await rememberResult("b", "test-b");
  await rememberResult("c", "test-c");
  await forgetResult("b");
  await expect(readFinishedResults()).resolves.toEqual([
    { resultId: "a", testId: "test-a" },
    { resultId: "c", testId: "test-c" },
  ]);
});

it("하나뿐인 결과를 잊으면 빈 목록이 된다", async () => {
  await rememberResult("a", "test-a");
  await forgetResult("a");
  await expect(readFinishedResults()).resolves.toEqual([]);
});

it("같은 결과를 다시 기억하면 맨 뒤로 옮긴다", async () => {
  await rememberResult("a", "test-a");
  await rememberResult("b", "test-b");
  await rememberResult("a", "test-a");
  await expect(readIds()).resolves.toEqual(["b", "a"]);
});
