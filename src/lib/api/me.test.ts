import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { checkRoadmapItem } from "./me";

vi.mock("server-only", () => ({}));

const fetchMock = vi.fn<typeof fetch>();

beforeEach(() => {
  vi.stubEnv("API_BASE_URL", "http://api.test");
  vi.stubGlobal("fetch", fetchMock);
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

it("로드맵 항목의 체크 상태를 PUT으로 보낸다", async () => {
  fetchMock.mockResolvedValue(Response.json({}));

  await checkRoadmapItem("token", "a/b", "fe-1-1", false);
  const [url, init] = fetchMock.mock.lastCall ?? [];
  expect(url).toBe(
    "http://api.test/api/v1/users/me/roadmaps/a%2Fb/items/fe-1-1",
  );
  expect(init).toMatchObject({
    method: "PUT",
    body: JSON.stringify({ done: false }),
    headers: { Authorization: "Bearer token" },
  });
});
