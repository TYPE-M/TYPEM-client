import { redirect } from "next/navigation";
import type { NextRequest } from "next/server";
import { saveLoginState } from "@/features/auth/login-state";
import { getAuthorizeUrl } from "@/lib/api/auth";
import { RESULTS_PARAM, ROADMAP_PARAM, ROUTES } from "@/lib/routes";

/** DataGSM 로그인 화면으로 보낸다. */
export async function GET(request: NextRequest) {
  // 주소를 먼저 읽어야 빌드할 때 실행되지 않는다.
  const returnTo = readReturnTo(request.nextUrl.searchParams);
  const authorize = await getAuthorizeUrl().catch((error) => {
    console.error("DataGSM 로그인 주소를 받지 못했습니다.", error);
    return null;
  });
  if (!authorize) redirect(ROUTES.loginFailed("error"));
  await saveLoginState(authorize.state, returnTo);
  redirect(authorize.url);
}

/** 다른 사이트로 보내는 링크를 만들 수 없도록 주소를 그대로 받지 않는다. */
function readReturnTo(params: URLSearchParams): string {
  const majorId = params.get(ROADMAP_PARAM);
  if (majorId) return ROUTES.roadmap(majorId);
  return params.has(RESULTS_PARAM) ? ROUTES.results : ROUTES.home;
}
