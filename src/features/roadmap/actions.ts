"use server";

import { refresh, updateTag } from "next/cache";
import { ApiError } from "@/lib/api/client";
import { ROADMAP_TAG } from "@/lib/api/majors";
import { checkRoadmapItem } from "@/lib/api/me";
import { readAccessToken } from "@/lib/auth/session";

/**
 * login은 로그인이 끝나서 다시 로그인해야 한다는 뜻이다.
 * changed는 관리자가 그 항목을 지워서 로드맵을 새로 불러왔다는 뜻이다.
 */
export async function checkItemAction(
  majorId: string,
  itemId: string,
  done: boolean,
): Promise<"saved" | "login" | "changed" | "failed"> {
  const accessToken = await readAccessToken();
  if (!accessToken) return "login";
  try {
    await checkRoadmapItem(accessToken, majorId, itemId, done);
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) return "login";
    if (error instanceof ApiError && error.status === 404) {
      updateTag(ROADMAP_TAG);
      return "changed";
    }
    console.error("로드맵 항목을 체크하지 못했습니다.", error);
    return "failed";
  }
  refresh();
  return "saved";
}
