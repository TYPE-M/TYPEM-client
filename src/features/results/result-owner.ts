import "server-only";
import { getViewer } from "@/lib/auth/viewer";
import { readFinishedResults } from "./finished-results";

/** 이 브라우저에서 끝냈거나 로그인한 계정에 있는 결과인지 알려준다. 서버 오류로 확인하지 못하면 "failed" */
export async function isMyResult(
  resultId: string,
): Promise<boolean | "failed"> {
  if ((await readFinishedResults()).includes(resultId)) return true;
  const results = (await getViewer())?.results;
  if (!results) return false;
  if (results === "failed") return "failed";
  return results.some((result) => result.resultId === resultId);
}
