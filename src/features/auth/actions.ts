"use server";

import { redirect } from "next/navigation";
import { forgetFinishedTests } from "@/features/assessment/finished-tests";
import { forgetFinishedResults } from "@/features/results/finished-results";
import { logout } from "@/lib/api/auth";
import {
  clearSession,
  readAccessToken,
  readRefreshToken,
} from "@/lib/auth/session";
import { ROUTES } from "@/lib/routes";

export async function logoutAction(): Promise<void> {
  const accessToken = await readAccessToken();
  const refreshToken = await readRefreshToken();
  if (accessToken && refreshToken) {
    // 서버에 알리지 못해도 이 브라우저에서는 로그아웃한다.
    await logout(accessToken, refreshToken).catch((error) => {
      console.error("refresh 토큰을 폐기하지 못했습니다.", error);
    });
  }
  await clearSession();
  // 학교 컴퓨터처럼 같이 쓰는 기기에서 다음 사람에게 내 결과가 보이거나 넘어가지 않게 한다.
  await forgetFinishedResults();
  await forgetFinishedTests();
  redirect(ROUTES.home);
}
