import { getActiveTest } from "@/features/assessment/active-test";
import { getViewer } from "@/lib/auth/viewer";
import { ROUTES } from "@/lib/routes";
import { MenuLink } from "./menu-link";

/** 로그인했거나 풀던 검사가 있으면 메인 화면으로, 아니면 바로 검사로 간다. */
export async function CurrentStartMenu() {
  const [viewer, active] = await Promise.all([getViewer(), getActiveTest()]);
  const hasCard = viewer || (active && active !== "failed");
  return <StartMenu href={hasCard ? ROUTES.home : ROUTES.test} />;
}

export function StartMenu({ href }: { href: string }) {
  return <MenuLink href={href} icon="play" label="검사 시작하기" />;
}
