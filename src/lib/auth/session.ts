import "server-only";
import { cookies } from "next/headers";
import type { Tokens } from "@/lib/api/types";
import { cookieOptions, DAY } from "@/lib/cookies";

export const ACCESS_COOKIE = "typem_access";
/** src/proxy.ts의 matcher에도 같은 이름이 있다. */
export const REFRESH_COOKIE = "typem_refresh";
/** 서버가 거절한 refresh 토큰을 적어 두는 쿠키 */
export const REJECTED_COOKIE = "typem_rejected";

// 서버의 refresh 토큰 유효 기간과 같다.
export const SESSION_COOKIE_OPTIONS = cookieOptions(14 * DAY);

export async function readAccessToken(): Promise<string | undefined> {
  return (await cookies()).get(ACCESS_COOKIE)?.value;
}

export async function readRefreshToken(): Promise<string | undefined> {
  return (await cookies()).get(REFRESH_COOKIE)?.value;
}

export async function saveSession({ accessToken, refreshToken }: Tokens) {
  const store = await cookies();
  store.set(ACCESS_COOKIE, accessToken, SESSION_COOKIE_OPTIONS);
  store.set(REFRESH_COOKIE, refreshToken, SESSION_COOKIE_OPTIONS);
}

export async function clearSession() {
  const store = await cookies();
  store.delete(ACCESS_COOKIE);
  store.delete(REFRESH_COOKIE);
}
