import { beforeEach, expect, it, vi } from "vitest";
import { saveLoginState, takeLoginState } from "./login-state";

const jar = vi.hoisted(() => new Map<string, string>());
vi.mock("server-only", () => ({}));
vi.mock("next/headers", () => ({
  cookies: async () => ({
    get: (name: string) =>
      jar.has(name) ? { value: jar.get(name) } : undefined,
    set: (name: string, value: string) => jar.set(name, value),
    delete: (name: string) => jar.delete(name),
  }),
}));

beforeEach(() => jar.clear());

it("이 브라우저가 시작한 로그인이면 돌아갈 경로를 준다", async () => {
  await saveLoginState("mine", "/results");
  await expect(takeLoginState("mine")).resolves.toBe("/results");
});

it("다른 사람이 만든 주소로 들어오면 거절한다", async () => {
  await saveLoginState("mine", "/results");
  await expect(takeLoginState("forged")).resolves.toBeNull();
});

it("시작한 적이 없으면 state가 비어 있어도 거절한다", async () => {
  await expect(takeLoginState(null)).resolves.toBeNull();
  await expect(takeLoginState("")).resolves.toBeNull();
});

it("한 번 확인한 state는 다시 쓸 수 없다", async () => {
  await saveLoginState("mine", "/results");
  await takeLoginState("mine");
  await expect(takeLoginState("mine")).resolves.toBeNull();
});

it("쿠키가 망가졌으면 거절한다", async () => {
  jar.set("typem_login_state", "{");
  await expect(takeLoginState("mine")).resolves.toBeNull();
});
