import { formatProgress } from "@/features/assessment/progress";
import { loadMyRoadmaps } from "@/features/roadmap/load-roadmap";
import { ROUTES } from "@/lib/routes";
import { MenuLink } from "./menu-link";
import { Divider, SectionTitle } from "./menu-section";

const VISIBLE_ROADMAPS = 3;

/** 최근에 체크한 전공만 보여준다. 나머지는 마이페이지에 있다. */
export async function RoadmapMenus() {
  const roadmaps = await loadMyRoadmaps();
  if (!roadmaps?.length || roadmaps === "failed") return null;
  return (
    <>
      <Divider />
      <SectionTitle>로드맵</SectionTitle>
      {roadmaps
        .slice(0, VISIBLE_ROADMAPS)
        .map(({ majorId, name, doneCount, totalCount }) => (
          <MenuLink
            key={majorId}
            href={ROUTES.roadmap(majorId)}
            icon="map"
            label={name}
            count={formatProgress({ current: doneCount, total: totalCount })}
          />
        ))}
    </>
  );
}
