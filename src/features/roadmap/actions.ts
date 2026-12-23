"use server";

import { refresh } from "next/cache";
import { ApiError } from "@/lib/api/client";
import { checkRoadmapItem } from "@/lib/api/me";
import { readAccessToken } from "@/lib/auth/session";

/** login은 로그인이 끝나서 다시 로그인해야 한다는 뜻이다. */
export async function checkItemAction(
  majorId: string,
  itemId: string,
  done: boolean,
): Promise<"saved" | "login" | "failed"> {
  const accessToken = await readAccessToken();
  if (!accessToken) return "login";
  try {
    await checkRoadmapItem(accessToken, majorId, itemId, done);
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) return "login";
    console.error("로드맵 항목을 체크하지 못했습니다.", error);
    return "failed";
  }
  refresh();
  return "saved";
}
