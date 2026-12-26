import "server-only";
import { cache } from "react";
import { connection } from "next/server";
import { getResult } from "@/lib/api/results";
import type { TestResult } from "@/lib/api/types";
import { getViewer } from "@/lib/auth/viewer";
import { readFinishedResults } from "./finished-results";

/** 내 결과 중 가장 최근 것. 로그인하지 않았으면 이 브라우저에서 마지막으로 끝낸 검사 결과. 없으면 null */
export const getLastResult = cache(async (): Promise<TestResult | null> => {
  const savedIds = (await readFinishedResults())
    .map(({ resultId }) => resultId)
    .reverse();
  const results = (await getViewer())?.results;
  const latest = results === "failed" ? undefined : results?.[0];
  const resultIds = latest ? [latest.resultId] : savedIds;
  if (!resultIds.length) return null;
  // 미리 불러올 때는 요청하지 않고, 실제로 화면을 열 때까지 기다린다.
  await connection();
  try {
    // 다른 기기에서 삭제한 결과는 이 브라우저의 목록에 남아 있어서, 있는 결과가 나올 때까지 찾는다.
    for (const resultId of resultIds) {
      const result = await getResult(resultId);
      if (result) return result;
    }
  } catch (error) {
    console.error("마지막 검사 결과를 불러오지 못했습니다.", error);
  }
  return null;
});
