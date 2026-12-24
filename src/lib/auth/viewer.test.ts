import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { getViewer } from "./viewer";

const session = vi.hoisted(() => ({ readAccessToken: vi.fn() }));

vi.mock("server-only", () => ({}));
vi.mock("next/server", () => ({ connection: vi.fn() }));
vi.mock("./session", () => session);

const INFO = { name: "학생", grade: 2, role: "STUDENT" };

/** 주소마다 다른 응답을 준다. */
function respond(info: () => Response, results: () => Response) {
  vi.stubGlobal("fetch", async (url: string) =>
    url.endsWith("/users/me") ? info() : results(),
  );
}

const ok = (body: object) => () => Response.json(body);
const fail = (status: number) => () => new Response(null, { status });

beforeEach(() => {
  vi.stubEnv("API_BASE_URL", "http://api.test");
  vi.spyOn(console, "error").mockImplementation(() => {});
  session.readAccessToken.mockResolvedValue("token");
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

it("토큰이 없으면 로그인하지 않은 것으로 본다", async () => {
  session.readAccessToken.mockResolvedValue(undefined);
  await expect(getViewer()).resolves.toBeNull();
});

it("서버가 토큰을 거절하면 로그인하지 않은 것으로 본다", async () => {
  respond(fail(401), fail(500));
  await expect(getViewer()).resolves.toBeNull();
});

it("서버 오류는 로그아웃으로 보지 않는다", async () => {
  respond(fail(500), fail(502));
  await expect(getViewer()).resolves.toEqual({
    info: "failed",
    results: "failed",
  });
});

it("결과만 불러오지 못해도 내 정보는 준다", async () => {
  respond(ok(INFO), fail(500));
  await expect(getViewer()).resolves.toEqual({
    info: INFO,
    results: "failed",
  });
});
