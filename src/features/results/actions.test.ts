import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { ApiError } from "@/lib/api/client";
import { deleteResultAction } from "./actions";

const cache = vi.hoisted(() => ({ refresh: vi.fn() }));
const me = vi.hoisted(() => ({ deleteMyResult: vi.fn() }));
const session = vi.hoisted(() => ({ readAccessToken: vi.fn() }));
const finished = vi.hoisted(() => ({ forgetResult: vi.fn() }));
vi.mock("server-only", () => ({}));
vi.mock("next/cache", () => cache);
vi.mock("@/lib/api/me", () => me);
vi.mock("@/lib/auth/session", () => session);
vi.mock("./finished-results", () => finished);

beforeEach(() => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  session.readAccessToken.mockResolvedValue("access");
  me.deleteMyResult.mockResolvedValue(undefined);
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.clearAllMocks();
});

it("결과를 지우면 이 브라우저의 기록에서도 지운다", async () => {
  await expect(deleteResultAction("mine")).resolves.toBe("deleted");
  expect(finished.forgetResult).toHaveBeenCalledWith("mine");
  expect(cache.refresh).toHaveBeenCalled();
});

it("다른 탭에서 먼저 지운 결과도 지운 것으로 본다", async () => {
  me.deleteMyResult.mockRejectedValue(new ApiError(404, "CODE", "message"));
  await expect(deleteResultAction("mine")).resolves.toBe("deleted");
});

it("로그인이 끝났으면 로그인하라고 알린다", async () => {
  me.deleteMyResult.mockRejectedValue(new ApiError(401, "CODE", "message"));
  await expect(deleteResultAction("mine")).resolves.toBe("login");
  session.readAccessToken.mockResolvedValue(undefined);
  await expect(deleteResultAction("mine")).resolves.toBe("login");
});

it("지우지 못하면 이 브라우저의 기록을 그대로 둔다", async () => {
  me.deleteMyResult.mockRejectedValue(new Error("down"));
  await expect(deleteResultAction("mine")).resolves.toBe("failed");
  expect(finished.forgetResult).not.toHaveBeenCalled();
});
