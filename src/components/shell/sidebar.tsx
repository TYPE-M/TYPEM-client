import { Suspense, type ReactNode } from "react";
import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { getActiveTest } from "@/features/assessment/active-test";
import { getProgress } from "@/features/assessment/progress";
import { MajorTree, MajorTreeSkeleton } from "@/features/majors/major-tree";
import type { Progress, Viewer } from "@/lib/auth/viewer";
import { ROUTES } from "@/lib/routes";
import { GuideDialog } from "./guide-dialog";
import { MenuLink } from "./menu-link";
import { SidebarFrame } from "./sidebar-frame";

export function Sidebar({ viewer }: { viewer: Viewer | null }) {
  return (
    <SidebarFrame>
      <nav aria-label="주 메뉴" className="flex flex-col gap-1.5">
        <SectionTitle>검사</SectionTitle>
        <MenuLink
          href={viewer ? ROUTES.home : ROUTES.test}
          icon="play"
          label="검사 시작하기"
        />
        <Suspense>
          <ResumeMenu />
        </Suspense>
        {viewer && <StudentMenu viewer={viewer} />}
        <Divider />
        <SectionTitle>전공 도감</SectionTitle>
        <Suspense fallback={<MajorTreeSkeleton />}>
          <MajorTree />
        </Suspense>
      </nav>
      <div className="mt-auto flex items-center justify-between pt-6">
        <Profile viewer={viewer} />
        <GuideDialog />
      </div>
    </SidebarFrame>
  );
}

async function ResumeMenu() {
  const active = await getActiveTest();
  if (!active || active === "failed") return null;
  return (
    <MenuLink
      href={ROUTES.resume}
      icon="test"
      label="검사 이어하기"
      count={formatProgress(getProgress(active.state))}
    />
  );
}

function StudentMenu({ viewer }: { viewer: Viewer }) {
  const { resultCount, roadmap } = viewer;
  return (
    <>
      <MenuLink
        href={ROUTES.results}
        icon="chart"
        label="내 검사 결과"
        count={String(resultCount)}
      />
      {roadmap && (
        <>
          <Divider />
          <SectionTitle>로드맵</SectionTitle>
          <MenuLink
            href={ROUTES.roadmap(roadmap.majorId)}
            icon="map"
            label={roadmap.majorName}
            count={formatProgress(roadmap.progress)}
          />
        </>
      )}
    </>
  );
}

function Profile({ viewer }: { viewer: Viewer | null }) {
  const content = (
    <>
      <span className="flex size-13 items-center justify-center rounded-full border border-default bg-surface text-brand shadow-raised">
        <Icon name="user" />
      </span>
      <span>
        <span className="block text-label-l">
          {viewer ? viewer.name : "로그인하세요"}
        </span>
        <span className="block text-caption-m text-body">
          {viewer ? viewer.studentNumber : "학교 계정으로 시작"}
        </span>
      </span>
    </>
  );
  const className = "flex items-center gap-3.5 rounded-full px-0.5";
  if (viewer) return <div className={className}>{content}</div>;
  return (
    <Link href={ROUTES.login} className={className}>
      {content}
    </Link>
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
