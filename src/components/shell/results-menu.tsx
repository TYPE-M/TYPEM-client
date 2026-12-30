import { getViewer } from "@/lib/auth/viewer";
import { ROUTES } from "@/lib/routes";
import { MenuLink } from "./menu-link";

/** 로그인한 학생에게만 보여준다. */
export async function ResultsMenu() {
  const viewer = await getViewer();
  if (!viewer) return null;
  return (
    <MenuLink
      href={ROUTES.results}
      icon="chart"
      label="내 검사 결과"
      count={
        viewer.results === "failed" ? undefined : String(viewer.results.length)
      }
    />
  );
}
