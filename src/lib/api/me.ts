import "server-only";
import { apiFetch, bearer, put } from "./client";
import type { MyInfo, MyResult, MyRoadmap } from "./types";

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

/** 하나라도 체크한 전공을 최근에 체크한 순서로 준다. */
export async function getMyRoadmaps(accessToken: string): Promise<MyRoadmap[]> {
  const { roadmaps } = await apiFetch<{ roadmaps: MyRoadmap[] }>(
    "/users/me/roadmaps",
    { cache: "no-store", headers: bearer(accessToken) },
  );
  return roadmaps;
}

export async function getCheckedItemIds(
  accessToken: string,
  majorId: string,
): Promise<string[]> {
  const { checkedItemIds } = await apiFetch<{ checkedItemIds: string[] }>(
    `/users/me/roadmaps/${encodeURIComponent(majorId)}/progress`,
    { cache: "no-store", headers: bearer(accessToken) },
  );
  return checkedItemIds;
}

/** 여러 번 보내도 결과가 같다. */
export function checkRoadmapItem(
  accessToken: string,
  majorId: string,
  itemId: string,
  done: boolean,
): Promise<void> {
  return put(
    `/users/me/roadmaps/${encodeURIComponent(majorId)}/items/${encodeURIComponent(itemId)}`,
    { done },
    { headers: bearer(accessToken) },
  );
}
