import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { ApiError } from "@/lib/api/client";
import {
  loadCheckedItemIds,
  loadMyRoadmaps,
  loadRoadmap,
} from "./load-roadmap";

const majors = vi.hoisted(() => ({ getRoadmap: vi.fn() }));
const me = vi.hoisted(() => ({
  getCheckedItemIds: vi.fn(),
  getMyRoadmaps: vi.fn(),
}));
const session = vi.hoisted(() => ({ readAccessToken: vi.fn() }));
vi.mock("server-only", () => ({}));
vi.mock("next/server", () => ({ connection: vi.fn() }));
vi.mock("@/lib/api/majors", () => majors);
vi.mock("@/lib/api/me", () => me);
vi.mock("@/lib/auth/session", () => session);

beforeEach(() => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  session.readAccessToken.mockResolvedValue("access");
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.clearAllMocks();
});

it("없는 로드맵과 서버 오류를 구분한다", async () => {
  majors.getRoadmap.mockResolvedValue(null);
  await expect(loadRoadmap("gone")).resolves.toBeNull();
  majors.getRoadmap.mockRejectedValue(new Error("down"));
  await expect(loadRoadmap("ai")).resolves.toBe("failed");
});

it("로그인하지 않았으면 서버에 묻지 않고 null을 준다", async () => {
  session.readAccessToken.mockResolvedValue(undefined);
  await expect(loadCheckedItemIds("ai")).resolves.toBeNull();
  expect(me.getCheckedItemIds).not.toHaveBeenCalled();
});

it("로그인이 끝났으면 로그인하지 않은 것으로 본다", async () => {
  me.getCheckedItemIds.mockRejectedValue(new ApiError(401, "CODE", "message"));
  await expect(loadCheckedItemIds("ai")).resolves.toBeNull();
});

it("체크한 기록을 받지 못하면 failed를 준다", async () => {
  me.getCheckedItemIds.mockRejectedValue(new ApiError(500, "CODE", "message"));
  await expect(loadCheckedItemIds("ai")).resolves.toBe("failed");
});

it("내 로드맵의 전공을 짧은 이름으로 준다", async () => {
  me.getMyRoadmaps.mockResolvedValue([{ majorId: "backend", name: "백엔드" }]);
  await expect(loadMyRoadmaps()).resolves.toEqual([
    { majorId: "backend", name: "Backend" },
  ]);
});
