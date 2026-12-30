import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getMajor, getMajors, getRoadmap } from "./majors";

vi.mock("server-only", () => ({}));
vi.mock("next/cache", () => ({ cacheLife: vi.fn(), cacheTag: vi.fn() }));

const fetchMock = vi.fn<typeof fetch>();

beforeEach(() => {
  vi.stubEnv("API_BASE_URL", "http://api.test");
  vi.stubGlobal("fetch", fetchMock);
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  fetchMock.mockReset();
});

describe("전공 API", () => {
  it("트랙으로 전공 목록을 조회한다", async () => {
    const major = {
      majorId: "cloud",
      name: "클라우드 컴퓨팅",
      track: "SKILL",
      description: null,
    };
    fetchMock.mockResolvedValue(Response.json({ majors: [major] }));

    await expect(getMajors("SKILL")).resolves.toEqual([major]);
    expect(fetchMock.mock.lastCall?.[0]).toBe(
      "http://api.test/api/v1/majors?track=SKILL",
    );
  });

  it("전공 id를 인코딩해서 로드맵을 조회한다", async () => {
    fetchMock.mockResolvedValue(
      Response.json({ majorId: "a/b", totalCount: 0, stages: [] }),
    );

    await getRoadmap("a/b");
    expect(fetchMock.mock.lastCall?.[0]).toBe(
      "http://api.test/api/v1/majors/a%2Fb/roadmap",
    );
  });

  it("없는 전공이면 null을 준다", async () => {
    fetchMock.mockResolvedValue(
      Response.json(
        {
          status: 404,
          code: "MAJOR_NOT_FOUND",
          message: "전공을 찾을 수 없습니다.",
          errors: [],
        },
        { status: 404 },
      ),
    );

    await expect(getMajor("none")).resolves.toBeNull();
  });

  it("에러 본문이 JSON이 아니어도 ApiError를 던진다", async () => {
    fetchMock.mockResolvedValue(new Response("<html>", { status: 502 }));

    await expect(getMajors()).rejects.toMatchObject({
      name: "ApiError",
      status: 502,
      code: "UNKNOWN",
    });
  });
});
