import "server-only";
import { apiFetch, bearer } from "./client";
import type { MyInfo, MyResult } from "./types";

export function getMyInfo(accessToken: string): Promise<MyInfo> {
  return apiFetch("/users/me", {
    cache: "no-store",
    headers: bearer(accessToken),
  });
}

/** 최신순으로 준다. */
export async function getMyResults(accessToken: string): Promise<MyResult[]> {
  const { results } = await apiFetch<{ results: MyResult[] }>(
    "/users/me/results",
    { cache: "no-store", headers: bearer(accessToken) },
  );
  return results;
}

/** 결과와 함께 그 검사도 지운다. 공유한 링크도 열리지 않는다. */
export function deleteMyResult(accessToken: string, resultId: string) {
  return apiFetch<void>(`/users/me/results/${encodeURIComponent(resultId)}`, {
    method: "DELETE",
    headers: bearer(accessToken),
  });
}
