import { Suspense } from "react";
import { getActiveTest } from "@/features/assessment/active-test";
import { formatProgress, getProgress } from "@/features/assessment/progress";
import { MajorTree, MajorTreeSkeleton } from "@/features/majors/major-tree";
import { loadMyRoadmaps } from "@/features/roadmap/load-roadmap";
import { getViewer } from "@/lib/auth/viewer";
import { ROUTES } from "@/lib/routes";
import { GuideDialog } from "./guide-dialog";
import { MenuLink } from "./menu-link";
import { Divider, SectionTitle } from "./menu-section";
import { SidebarFrame } from "./sidebar-frame";
import { SidebarProfile } from "./sidebar-profile";

const VISIBLE_ROADMAPS = 3;

export function Sidebar() {
  return (
    <SidebarFrame>
      <nav aria-label="주 메뉴" className="flex flex-col gap-1.5">
        <SectionTitle>검사</SectionTitle>
        <Suspense fallback={<StartMenu href={ROUTES.test} />}>
          <CurrentStartMenu />
        </Suspense>
        <Suspense>
          <ResumeMenu />
        </Suspense>
        <Suspense>
          <ResultsMenu />
        </Suspense>
        <Suspense>
          <RoadmapMenus />
        </Suspense>
        <Divider />
        <SectionTitle>전공 도감</SectionTitle>
        <Suspense fallback={<MajorTreeSkeleton />}>
          <MajorTree />
        </Suspense>
      </nav>
      {/* 메뉴가 길어서 스크롤해도 아래에 그대로 보인다. 화면 배율에 따라 생기는 틈으로 메뉴가 비치지 않게 1px 내린다. */}
      <div className="sticky -bottom-px mt-auto flex items-center justify-between bg-surface pt-6 pb-4 lg:pb-7">
        <Suspense fallback={<div className="h-13" />}>
          <SidebarProfile />
        </Suspense>
        <GuideDialog />
      </div>
    </SidebarFrame>
  );
}

/** 로그인했거나 풀던 검사가 있으면 메인 화면으로, 아니면 바로 검사로 간다. */
async function CurrentStartMenu() {
  const [viewer, active] = await Promise.all([getViewer(), getActiveTest()]);
  const hasCard = viewer || (active && active !== "failed");
  return <StartMenu href={hasCard ? ROUTES.home : ROUTES.test} />;
}

function StartMenu({ href }: { href: string }) {
  return <MenuLink href={href} icon="play" label="검사 시작하기" />;
}

async function ResumeMenu() {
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

async function ResultsMenu() {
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

/** 최근에 체크한 전공만 보여준다. 나머지는 마이페이지에 있다. */
async function RoadmapMenus() {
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
