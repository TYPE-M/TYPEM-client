import "server-only";
import { apiFetch, bearer, post, TIMEOUT_MS } from "./client";
import type { Tokens } from "./types";

/** state는 DataGSM에서 돌아왔을 때 받은 값과 비교한다. */
export function getAuthorizeUrl(): Promise<{ url: string; state: string }> {
  return apiFetch("/auth/datagsm/authorize-url", { cache: "no-store" });
}

/** 로그인하기 전에 끝낸 검사를 같이 보내면 내 결과로 옮겨진다. */
export function login(
  code: string,
  anonymousTestIds: string[],
): Promise<Tokens> {
  return post(
    "/auth/datagsm/callback",
    { code, anonymousTestIds },
    { timeoutMs: TIMEOUT_MS.long },
  );
}

/**
 * 보낸 refresh 토큰은 더 쓸 수 없다.
 * 서버가 처리한 뒤 응답을 받지 못하면 로그인이 풀리므로 넉넉하게 기다린다.
 */
export function refresh(refreshToken: string): Promise<Tokens> {
  return post(
    "/auth/refresh",
    { refreshToken },
    { timeoutMs: TIMEOUT_MS.long },
  );
}

export function logout(accessToken: string, refreshToken: string) {
  return post<void>(
    "/auth/logout",
    { refreshToken },
    { headers: bearer(accessToken) },
  );
}
