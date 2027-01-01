import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buttonStyles } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { LoadFailed } from "@/components/ui/load-failed";
import { loadMajor } from "@/features/majors/load-majors";
import { getFullName } from "@/features/majors/major-name";
import {
  loadCheckedItemIds,
  loadRoadmap,
} from "@/features/roadmap/load-roadmap";
import { MAJOR_NOTICES } from "@/features/roadmap/major-notices";
import { RoadmapChecklist } from "@/features/roadmap/roadmap-checklist";
import { RoadmapSkeleton } from "@/features/roadmap/roadmap-skeleton";
import { ROUTES } from "@/lib/routes";

type Props = PageProps<"/majors/[majorId]/roadmap">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { majorId } = await params;
  const major = await loadMajor(majorId);
  if (!major || major === "failed") return { title: "로드맵" };
  const name = getFullName(major);
  return {
    title: `${name} 로드맵`,
    description: `${name} 전공을 단계별로 공부하는 순서와 추천 자료를 볼 수 있어요.`,
  };
}

export default function RoadmapPage({ params }: Props) {
  return (
    <Suspense fallback={<RoadmapSkeleton />}>
      <RoadmapContent params={params} />
    </Suspense>
  );
}

async function RoadmapContent({ params }: Pick<Props, "params">) {
  const { majorId } = await params;
  const [major, roadmap, savedIds] = await Promise.all([
    loadMajor(majorId),
    loadRoadmap(majorId),
    loadCheckedItemIds(majorId),
  ]);
  if (major === "failed" || roadmap === "failed" || savedIds === "failed") {
    return <LoadFailed title="로드맵을 불러오지 못했어요" />;
  }
  if (!major || !roadmap) notFound();
  const notice = MAJOR_NOTICES[majorId];
  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-heading-3 sm:text-heading-2">
            {getFullName(major)} 로드맵
          </h1>
          <p className="text-body-s text-body sm:text-body-l">
            한 단계씩 따라가며 끝낸 항목을 체크해 보세요.
          </p>
        </div>
        <Link
          href={ROUTES.major(majorId)}
          className={buttonStyles("secondary", "m")}
        >
          전공 설명 보기
          <Icon name="arrow-right" />
        </Link>
      </header>
      {notice && (
        <p className="flex gap-3 rounded-md border border-warning bg-warning px-5 py-4 text-body-m">
          <Icon name="info" className="mt-0.5 text-warning" />
          {notice}
        </p>
      )}
      {roadmap.stages.length > 0 ? (
        <RoadmapChecklist
          name={getFullName(major)}
          roadmap={roadmap}
          savedIds={savedIds}
        />
      ) : (
        <p className="text-body-m text-body">아직 로드맵이 없어요.</p>
      )}
    </div>
  );
}
