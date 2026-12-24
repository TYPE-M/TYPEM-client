import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { getResult } from "@/lib/api/results";
import type { TestResult } from "@/lib/api/types";
import { getViewer } from "@/lib/auth/viewer";
import { cookieOptions, DAY } from "@/lib/cookies";

const RESULT_COOKIE = "typem_result";

export async function rememberResult(resultId: string) {
  (await cookies()).set(RESULT_COOKIE, resultId, cookieOptions(365 * DAY));
}

export async function forgetLastResult() {
  (await cookies()).delete(RESULT_COOKIE);
}

/** 내 결과 중 가장 최근 것. 로그인하지 않았으면 이 브라우저에서 마지막으로 끝낸 검사 결과. 없으면 null */
export const getLastResult = cache(async (): Promise<TestResult | null> => {
  const savedId = (await cookies()).get(RESULT_COOKIE)?.value;
  const results = (await getViewer())?.results;
  const latest = results === "failed" ? undefined : results?.[0];
  const resultId = latest?.resultId ?? savedId;
  if (!resultId) return null;
  // 미리 불러올 때는 요청하지 않고, 실제로 화면을 열 때까지 기다린다.
  await connection();
  try {
    return await getResult(resultId);
  } catch (error) {
    console.error("마지막 검사 결과를 불러오지 못했습니다.", error);
    return null;
  }
});
