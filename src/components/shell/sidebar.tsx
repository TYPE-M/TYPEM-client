import { Suspense } from "react";
import { MajorTree, MajorTreeSkeleton } from "@/features/majors/major-tree";
import { ROUTES } from "@/lib/routes";
import { GuideDialog } from "./guide-dialog";
import { Divider, SectionTitle } from "./menu-section";
import { ResultsMenu } from "./results-menu";
import { ResumeMenu } from "./resume-menu";
import { RoadmapMenus } from "./roadmap-menus";
import { SidebarFrame } from "./sidebar-frame";
import { SidebarProfile } from "./sidebar-profile";
import { CurrentStartMenu, StartMenu } from "./start-menu";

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
