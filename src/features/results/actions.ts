"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { ApiError } from "@/lib/api/client";
import { deleteMyResult } from "@/lib/api/me";
import { readAccessToken } from "@/lib/auth/session";
import { ROUTES } from "@/lib/routes";

/** 지우지 못하면 false를 준다. */
export async function deleteResultAction(resultId: string): Promise<boolean> {
  const accessToken = await readAccessToken();
  if (!accessToken) redirect(ROUTES.home);
  try {
    await deleteMyResult(accessToken, resultId);
  } catch (error) {
    // 다른 탭에서 먼저 지웠으면 목록만 새로 고친다.
    if (!(error instanceof ApiError && error.status === 404)) {
      console.error("검사 결과를 지우지 못했습니다.", error);
      return false;
    }
  }
  refresh();
  return true;
}
