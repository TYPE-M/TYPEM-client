import "server-only";
import { getResult } from "@/lib/api/results";
import { getTestReason } from "@/lib/api/tests";
import { readAccessToken } from "@/lib/auth/session";
import { getViewer } from "@/lib/auth/viewer";
import { readFinishedResults } from "./finished-results";

export type Reason =
  | { text: string }
  /** 검사한 사람이 아니다. */
  | "hidden"
  | "failed";

/** 검사에서 고른 답이 드러나는 추천 이유를, 이 브라우저에서 검사했거나 로그인한 계정의 결과일 때만 준다. */
export async function loadReason(resultId: string): Promise<Reason> {
  const testId = (await readFinishedResults()).find(
    (result) => result.resultId === resultId,
  )?.testId;
  const accessToken = await readAccessToken();
  const results = testId ? undefined : (await getViewer())?.results;
  if (results === "failed") return "failed";
  if (!testId && !results?.some((result) => result.resultId === resultId)) {
    return "hidden";
  }
  try {
    const text = testId
      ? await getTestReason(testId)
      : (await getResult(resultId, accessToken))?.reason;
    return text ? { text } : "hidden";
  } catch (error) {
    console.error("추천 이유를 불러오지 못했습니다.", error);
    return "failed";
  }
}
