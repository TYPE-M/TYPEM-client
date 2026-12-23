import "server-only";
import { cookies } from "next/headers";
import { cookieOptions } from "@/lib/cookies";

const STATE_COOKIE = "typem_login_state";
const TEN_MINUTES = 60 * 10;

/** returnTo는 로그인을 마치고 갈 우리 웹의 경로다. */
export async function saveLoginState(state: string, returnTo: string) {
  (await cookies()).set(
    STATE_COOKIE,
    JSON.stringify({ state, returnTo }),
    cookieOptions(TEN_MINUTES),
  );
}

/** 이 브라우저가 시작한 로그인이면 돌아갈 경로를, 아니면 null을 준다. 한 번 확인한 state는 다시 쓸 수 없다. */
export async function takeLoginState(
  state: string | null,
): Promise<string | null> {
  const store = await cookies();
  const saved = parse(store.get(STATE_COOKIE)?.value);
  store.delete(STATE_COOKIE);
  return saved && saved.state === state ? saved.returnTo : null;
}

function parse(
  value: string | undefined,
): { state: string; returnTo: string } | null {
  try {
    return value ? JSON.parse(value) : null;
  } catch {
    return null;
  }
}
