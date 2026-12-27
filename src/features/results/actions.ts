"use server";

import { refresh } from "next/cache";
import { ApiError } from "@/lib/api/client";
import { deleteMyResult } from "@/lib/api/me";
import { readAccessToken } from "@/lib/auth/session";
import { forgetResult } from "./finished-results";

/** login은 로그인이 끝나서 다시 로그인해야 한다는 뜻이다. */
export async function deleteResultAction(
  resultId: string,
): Promise<"deleted" | "login" | "failed"> {
  const accessToken = await readAccessToken();
  if (!accessToken) return "login";
  try {
    await deleteMyResult(accessToken, resultId);
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) return "login";
    // 다른 탭에서 먼저 지웠으면 목록만 새로 고친다.
    if (!(error instanceof ApiError && error.status === 404)) {
      console.error("검사 결과를 지우지 못했습니다.", error);
      return "failed";
    }
  }
  await forgetResult(resultId);
  refresh();
  return "deleted";
}
