import { Suspense, type ReactNode } from "react";
import { Icon } from "@/components/ui/icon";
import { getActiveTest } from "@/features/assessment/active-test";
import { getProgress, type Progress } from "@/features/assessment/progress";
import { LoginLink } from "@/features/auth/login-link";
import { MajorTree, MajorTreeSkeleton } from "@/features/majors/major-tree";
import { loadMyRoadmaps } from "@/features/roadmap/load-roadmap";
import { getViewer } from "@/lib/auth/viewer";
import { ROUTES } from "@/lib/routes";
import { GuideDialog } from "./guide-dialog";
import { MenuLink } from "./menu-link";
import { SidebarFrame } from "./sidebar-frame";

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
          <Profile />
        </Suspense>
        <GuideDialog />
      </div>
    </SidebarFrame>
  );
}

/** 메인 화면에 시작하거나 이어 풀 카드가 있으면 메인 화면으로, 아니면 바로 검사로 간다. */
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

async function Profile() {
  const viewer = await getViewer();
  if (!viewer) {
    return (
      <LoginLink className={PROFILE}>
        <ProfileContent title="로그인하세요" description="학교 계정으로 시작" />
      </LoginLink>
    );
  }
  if (viewer.info === "failed") {
    return (
      <div className={PROFILE}>
        <ProfileContent
          title="불러오지 못했어요"
          description="잠시 후 다시 열어 주세요"
        />
      </div>
    );
  }
  const { name, grade } = viewer.info;
  return (
    <div className={PROFILE}>
      <ProfileContent
        title={name ?? "이름 없음"}
        description={grade ? `${grade}학년` : "학교 계정"}
      />
    </div>
  );
}

const PROFILE = "flex items-center gap-3.5 rounded-full px-0.5";

function ProfileContent({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <>
      <span className="flex size-13 items-center justify-center rounded-full border border-default bg-surface text-brand shadow-raised">
        <Icon name="user" />
      </span>
      <span>
        <span className="block text-label-l">{title}</span>
        <span className="block text-caption-m text-body">{description}</span>
      </span>
    </>
  );
}

function SectionTitle({ children }: { children: ReactNode }) {
  return <h2 className="p-1 text-caption-m text-body">{children}</h2>;
}

function Divider() {
  return <hr className="my-3.5 border-default" />;
}

function formatProgress({ current, total }: Progress) {
  return `${current} / ${total}`;
}
