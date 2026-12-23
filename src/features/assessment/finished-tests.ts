import "server-only";
import { cookies } from "next/headers";
import { cookieOptions, DAY } from "@/lib/cookies";

const FINISHED_COOKIE = "typem_finished_tests";
// 서버가 로그인할 때 한 번에 받는 개수다.
const MAX_TESTS = 20;

/** 로그인할 때 내 결과로 옮기려고, 이 브라우저에서 끝낸 검사를 기억한다. */
export async function rememberFinishedTest(testId: string) {
  const testIds = [...(await readFinishedTests()), testId].slice(-MAX_TESTS);
  (await cookies()).set(
    FINISHED_COOKIE,
    testIds.join(","),
    cookieOptions(365 * DAY),
  );
}

export async function readFinishedTests(): Promise<string[]> {
  const value = (await cookies()).get(FINISHED_COOKIE)?.value;
  return value ? value.split(",").slice(-MAX_TESTS) : [];
}

export async function forgetFinishedTests() {
  (await cookies()).delete(FINISHED_COOKIE);
}
