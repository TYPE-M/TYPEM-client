import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { buttonStyles } from "@/components/ui/button";
import { LoadFailed } from "@/components/ui/load-failed";
import { Skeleton, SkeletonBox } from "@/components/ui/skeleton";
import { logoutAction } from "@/features/auth/actions";
import { MyResults } from "@/features/results/my-results";
import { loadMyRoadmaps } from "@/features/roadmap/load-roadmap";
import { MyRoadmaps } from "@/features/roadmap/my-roadmaps";
import { getViewer } from "@/lib/auth/viewer";
import { ROUTES } from "@/lib/routes";

export const metadata: Metadata = {
  title: "마이페이지",
  // 로그인한 사람마다 내용이 다르다.
  robots: { index: false },
};

export default function MyPage() {
  return (
    <div className="flex flex-col gap-8">
      <header className="flex items-center justify-between gap-4">
        <h1 className="text-heading-3 sm:text-heading-2">마이페이지</h1>
        <form action={logoutAction}>
          <button type="submit" className={buttonStyles("secondary", "m")}>
            로그아웃
          </button>
        </form>
      </header>
      <Suspense fallback={<ResultsSkeleton />}>
        <Results />
      </Suspense>
      <Suspense>
        <Roadmaps />
      </Suspense>
    </div>
  );
}

async function Results() {
  const viewer = await getViewer();
  if (!viewer) redirect(ROUTES.home);
  if (viewer.results === "failed") {
    return <LoadFailed title="검사 결과를 불러오지 못했어요" />;
  }
  return <MyResults results={viewer.results} />;
}

async function Roadmaps() {
  const roadmaps = await loadMyRoadmaps();
  // 로그인하지 않았으면 위의 Results가 메인으로 보낸다.
  return roadmaps && <MyRoadmaps roadmaps={roadmaps} />;
}

function ResultsSkeleton() {
  return (
    <Skeleton label="검사 결과를 불러오는 중" className="h-81.25">
      <SkeletonBox className="h-full" />
    </Skeleton>
  );
}
