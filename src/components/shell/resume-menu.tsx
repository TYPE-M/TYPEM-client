import { getActiveTest } from "@/features/assessment/active-test";
import { formatProgress, getProgress } from "@/features/assessment/progress";
import { ROUTES } from "@/lib/routes";
import { MenuLink } from "./menu-link";

/** 풀던 검사가 있을 때만 보여준다. */
export async function ResumeMenu() {
  const active = await getActiveTest();
  if (!active || active === "failed") return null;
  return (
    <MenuLink
      href={ROUTES.test}
      icon="test"
      label="검사 이어하기"
      count={formatProgress(getProgress(active.state))}
    />
  );
}
