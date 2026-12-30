import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { ApiError } from "@/lib/api/client";
import { ROADMAP_TAG } from "@/lib/api/majors";
import { checkItemAction } from "./actions";

const cache = vi.hoisted(() => ({ refresh: vi.fn(), updateTag: vi.fn() }));
const me = vi.hoisted(() => ({ checkRoadmapItem: vi.fn() }));
const session = vi.hoisted(() => ({ readAccessToken: vi.fn() }));
vi.mock("server-only", () => ({}));
vi.mock("next/cache", () => cache);
vi.mock("@/lib/api/me", () => me);
vi.mock("@/lib/auth/session", () => session);

beforeEach(() => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  session.readAccessToken.mockResolvedValue("access");
  me.checkRoadmapItem.mockResolvedValue(undefined);
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.clearAllMocks();
});

it("체크를 저장하고 진행도를 새로 고친다", async () => {
  await expect(checkItemAction("ai", "item", true)).resolves.toBe("saved");
  expect(me.checkRoadmapItem).toHaveBeenCalledWith(
    "access",
    "ai",
    "item",
    true,
  );
  expect(cache.refresh).toHaveBeenCalled();
});

it("로그인하지 않았으면 저장하지 않고 로그인하라고 알린다", async () => {
  session.readAccessToken.mockResolvedValue(undefined);
  await expect(checkItemAction("ai", "item", true)).resolves.toBe("login");
  expect(me.checkRoadmapItem).not.toHaveBeenCalled();
});

it("서버가 토큰을 거절해도 로그인하라고 알린다", async () => {
  me.checkRoadmapItem.mockRejectedValue(new ApiError(401, "CODE", "message"));
  await expect(checkItemAction("ai", "item", true)).resolves.toBe("login");
});

it("관리자가 지운 항목이면 로드맵을 새로 불러온다", async () => {
  me.checkRoadmapItem.mockRejectedValue(new ApiError(404, "CODE", "message"));
  await expect(checkItemAction("ai", "item", true)).resolves.toBe("changed");
  expect(cache.updateTag).toHaveBeenCalledWith(ROADMAP_TAG);
});

it("그 밖의 오류는 실패로 알린다", async () => {
  me.checkRoadmapItem.mockRejectedValue(new Error("down"));
  await expect(checkItemAction("ai", "item", true)).resolves.toBe("failed");
  expect(cache.refresh).not.toHaveBeenCalled();
});
