import "server-only";
import { cookies } from "next/headers";
import { cookieOptions, DAY } from "@/lib/cookies";

const RESULTS_COOKIE = "typem_result";
const MAX_RESULTS = 20;

/** 이 브라우저에서 끝낸 검사 결과를 기억한다. 로그인하지 않아도 내 결과인지 알 수 있다. */
export async function rememberResult(resultId: string) {
  const others = (await readFinishedResults()).filter((id) => id !== resultId);
  (await cookies()).set(
    RESULTS_COOKIE,
    [...others, resultId].slice(-MAX_RESULTS).join(","),
    cookieOptions(365 * DAY),
  );
}

/** 오래된 순서로 준다. */
export async function readFinishedResults(): Promise<string[]> {
  const value = (await cookies()).get(RESULTS_COOKIE)?.value;
  return value ? value.split(",") : [];
}

export async function forgetFinishedResults() {
  (await cookies()).delete(RESULTS_COOKIE);
}
