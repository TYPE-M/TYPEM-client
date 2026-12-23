import { redirect } from "next/navigation";
import type { NextRequest } from "next/server";
import { saveLoginState } from "@/features/auth/login-state";
import { getAuthorizeUrl } from "@/lib/api/auth";
import { ROADMAP_PARAM, ROUTES } from "@/lib/routes";

/** DataGSM 로그인 화면으로 보낸다. */
export async function GET(request: NextRequest) {
  const majorId = request.nextUrl.searchParams.get(ROADMAP_PARAM);
  const authorize = await getAuthorizeUrl().catch((error) => {
    console.error("DataGSM 로그인 주소를 받지 못했습니다.", error);
    return null;
  });
  if (!authorize) redirect(ROUTES.loginFailed("error"));
  await saveLoginState(
    authorize.state,
    majorId ? ROUTES.roadmap(majorId) : ROUTES.home,
  );
  redirect(authorize.url);
}
