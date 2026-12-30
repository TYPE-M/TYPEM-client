import "server-only";
import { cookies } from "next/headers";
import { cookieOptions, DAY } from "@/lib/cookies";

const RESULTS_COOKIE = "typem_result";
const MAX_RESULTS = 20;

type FinishedResult = { resultId: string; testId: string };

/** 이 브라우저에서 끝낸 검사 결과를 기억한다. 로그인하지 않아도 testId로 추천 이유를 받을 수 있다. */
export async function rememberResult(resultId: string, testId: string) {
  const others = await readOthers(resultId);
  await save([...others, { resultId, testId }].slice(-MAX_RESULTS));
}

/** 오래된 순서로 준다. */
export async function readFinishedResults(): Promise<FinishedResult[]> {
  const value = (await cookies()).get(RESULTS_COOKIE)?.value;
  if (!value) return [];
  return value.split(",").map((pair) => {
    const [resultId = "", testId = ""] = pair.split(":");
    return { resultId, testId };
  });
}

/** 삭제한 결과를 마지막 결과로 찾지 않게 한다. */
export async function forgetResult(resultId: string) {
  await save(await readOthers(resultId));
}

async function readOthers(resultId: string) {
  return (await readFinishedResults()).filter(
    (result) => result.resultId !== resultId,
  );
}

async function save(results: FinishedResult[]) {
  (await cookies()).set(
    RESULTS_COOKIE,
    results.map(({ resultId, testId }) => `${resultId}:${testId}`).join(","),
    cookieOptions(365 * DAY),
  );
}

export async function forgetFinishedResults() {
  (await cookies()).delete(RESULTS_COOKIE);
}
