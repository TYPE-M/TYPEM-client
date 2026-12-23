import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { getResult } from "@/lib/api/results";
import type { TestResult } from "@/lib/api/types";

const RESULT_COOKIE = "typem_result";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

export async function rememberResult(resultId: string) {
  (await cookies()).set(RESULT_COOKIE, resultId, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: COOKIE_MAX_AGE,
  });
}

/** 이 브라우저에서 마지막으로 끝낸 검사 결과. 없거나 불러오지 못하면 null */
export const getLastResult = cache(async (): Promise<TestResult | null> => {
  const resultId = (await cookies()).get(RESULT_COOKIE)?.value;
  if (!resultId) return null;
  try {
    return await getResult(resultId);
  } catch (error) {
    console.error("마지막 검사 결과를 불러오지 못했습니다.", error);
    return null;
  }
});
