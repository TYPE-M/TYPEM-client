import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { ApiError } from "@/lib/api/client";
import { getTest } from "@/lib/api/tests";
import type { TestState } from "@/lib/api/types";
import { cookieOptions, DAY } from "@/lib/cookies";

const TEST_COOKIE = "typem_test";

export type ActiveTest = { testId: string; state: TestState };

/** 이 브라우저에서 풀고 있는 검사. 없으면 null, 서버 오류로 알 수 없으면 "failed" */
export const getActiveTest = cache(
  async (): Promise<ActiveTest | null | "failed"> => {
    // 미리 렌더링할 때 cookies()가 던지는 신호를 잡지 않도록 try 밖에서 읽는다.
    const testId = await readTestId();
    if (!testId) return null;
    // 미리 불러올 때는 요청하지 않고, 실제로 화면을 열 때까지 기다린다.
    await connection();
    try {
      return { testId, state: await getTest(testId) };
    } catch (error) {
      if (error instanceof ApiError && error.status === 404) return null;
      console.error("풀던 검사를 불러오지 못했습니다.", error);
      return "failed";
    }
  },
);

export async function readTestId(): Promise<string | undefined> {
  return (await cookies()).get(TEST_COOKIE)?.value;
}

export async function rememberTest(testId: string) {
  (await cookies()).set(TEST_COOKIE, testId, cookieOptions(30 * DAY));
}

export async function forgetTest() {
  (await cookies()).delete(TEST_COOKIE);
}
