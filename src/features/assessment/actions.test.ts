import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  chooseMajorAction,
  chooseTrackAction,
  finishTestAction,
  saveAnswerAction,
} from "./actions";

const cookieStore = vi.hoisted(() => new Map<string, string>());
const revalidatePath = vi.hoisted(() => vi.fn());

vi.mock("server-only", () => ({}));
vi.mock("next/cache", () => ({ revalidatePath }));
vi.mock("next/server", () => ({ connection: vi.fn() }));
vi.mock("next/navigation", () => ({
  redirect: (url: string) => {
    throw new Error(`이동: ${url}`);
  },
  RedirectType: { replace: "replace" },
}));
vi.mock("next/headers", () => ({
  cookies: async () => ({
    get: (name: string) =>
      cookieStore.has(name) ? { value: cookieStore.get(name) } : undefined,
    set: (name: string, value: string) => cookieStore.set(name, value),
    delete: (name: string) => cookieStore.delete(name),
  }),
}));

const STATE = { phase: "MAJOR", finished: false };
const fetchMock = vi.fn<typeof fetch>();

function fail(status: number, code: string) {
  return Response.json({ status, code }, { status });
}

beforeEach(() => {
  vi.stubEnv("API_BASE_URL", "http://api.test");
  vi.stubGlobal("fetch", fetchMock);
  vi.spyOn(console, "error").mockImplementation(() => {});
  cookieStore.set("typem_test", "mine");
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  fetchMock.mockReset();
  revalidatePath.mockReset();
  cookieStore.clear();
});

describe("다른 탭에서 새 검사를 시작했을 때", () => {
  beforeEach(() => {
    cookieStore.set("typem_test", "other");
  });

  it("먼저 연 탭의 요청을 보내지 않고 이유를 준다", async () => {
    await expect(saveAnswerAction("mine", 1, 5)).resolves.toEqual({
      status: "replaced",
    });
    await expect(chooseTrackAction("mine", "SKILL")).resolves.toEqual({
      status: "replaced",
    });
    await expect(chooseMajorAction("mine", "ai")).resolves.toEqual({
      status: "replaced",
    });
    await expect(finishTestAction("mine", false)).resolves.toBe("replaced");
    expect(fetchMock).not.toHaveBeenCalled();
    expect(cookieStore.get("typem_test")).toBe("other");
  });
});

describe("같은 검사를 두 탭에서 풀 때", () => {
  it("다른 탭이 먼저 진행했으면 저장하지 않고 지금 상태를 준다", async () => {
    fetchMock
      .mockResolvedValueOnce(fail(409, "TYPE_ANSWER_LOCKED"))
      .mockResolvedValueOnce(Response.json(STATE));

    await expect(saveAnswerAction("mine", 1, 5)).resolves.toEqual({
      status: "synced",
      state: STATE,
    });
  });

  it("다른 탭이 먼저 끝냈으면 화면을 다시 그리지 않는다", async () => {
    // 쿠키 없이 검사 화면을 다시 그리면 새 검사가 시작된다.
    const finished = { ...STATE, finished: true };
    fetchMock.mockImplementation(async () => Response.json(finished));
    await saveAnswerAction("mine", 1, 5);
    expect(revalidatePath).toHaveBeenCalledOnce();

    cookieStore.delete("typem_test");
    await expect(saveAnswerAction("mine", 1, 5)).resolves.toEqual({
      status: "saved",
      state: finished,
    });
    expect(revalidatePath).toHaveBeenCalledOnce();
  });

  it("다른 탭이 먼저 끝냈으면 같은 결과로 이동한다", async () => {
    cookieStore.delete("typem_test");
    fetchMock.mockResolvedValue(Response.json({ resultId: "result" }));

    await expect(finishTestAction("mine", false)).rejects.toThrow(
      "이동: /results/result",
    );
  });
});

describe("점수가 비슷한 전공 중에서 고를 때", () => {
  const candidates = [
    { majorId: "ai", name: "AI" },
    { majorId: "iot", name: "IoT" },
  ];
  const finished = { ...STATE, finished: true };

  it("고른 전공의 id만 보낸다", async () => {
    const state = { ...finished, majorChoice: { candidates, chosen: "iot" } };
    fetchMock.mockResolvedValue(Response.json(state));

    await expect(chooseMajorAction("mine", "iot")).resolves.toEqual({
      status: "saved",
      state,
    });
    const [url, init] = fetchMock.mock.calls[0] ?? [];
    expect(url).toBe("http://api.test/api/v1/tests/mine/answers");
    expect(init?.body).toBe(JSON.stringify({ chosenMajor: "iot" }));
  });

  it.each(["MAJOR_CHOICE_NOT_ALLOWED", "TEST_ALREADY_COMPLETED"])(
    "다른 탭이 먼저 진행해서 %s이면 지금 상태를 준다",
    async (code) => {
      const state = { ...finished, majorChoice: null };
      fetchMock
        .mockResolvedValueOnce(fail(409, code))
        .mockResolvedValueOnce(Response.json(state));

      await expect(chooseMajorAction("mine", "ai")).resolves.toEqual({
        status: "synced",
        state,
      });
    },
  );
});

describe("답을 저장하지 못했을 때", () => {
  it("검사가 지워졌으면 일시적인 실패와 구분한다", async () => {
    fetchMock.mockImplementation(async () => fail(404, "TEST_NOT_FOUND"));

    await expect(saveAnswerAction("mine", 1, 5)).resolves.toEqual({
      status: "gone",
    });
    await expect(finishTestAction("mine", false)).resolves.toBe("gone");
  });

  it("서버 오류면 다시 눌러 보게 한다", async () => {
    fetchMock.mockResolvedValue(new Response("<html>", { status: 502 }));

    await expect(saveAnswerAction("mine", 1, 5)).resolves.toEqual({
      status: "failed",
    });
  });
});
