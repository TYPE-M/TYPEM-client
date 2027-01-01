import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { LoadFailed } from "@/components/ui/load-failed";
import { CompareSelects } from "@/features/majors/compare-selects";
import { CompareTable } from "@/features/majors/compare-table";
import { pickPair } from "@/features/majors/fit";
import { loadMajorsByIds, loadMajors } from "@/features/majors/load-majors";
import { CompareSkeleton } from "@/features/majors/major-skeletons";
import { getLastResult } from "@/features/results/last-result";
import type { MajorDetail } from "@/lib/api/types";
import { ROUTES } from "@/lib/routes";

export const metadata: Metadata = {
  title: "전공 비교",
  description:
    "두 전공이 하는 일, 핵심 기술, 만드는 것을 나란히 비교해 보세요.",
};

type Props = PageProps<"/majors/compare">;

export default function ComparePage({ searchParams }: Props) {
  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-1.5">
        <h1 className="text-heading-3 sm:text-heading-2">전공 비교</h1>
        <p className="text-body-s text-body sm:text-body-l">
          다른 전공들도 확인하며 관심 있는 전공을 찾아보세요.
        </p>
      </header>
      <Suspense fallback={<CompareSkeleton />}>
        <Compare searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function Compare({ searchParams }: Pick<Props, "searchParams">) {
  const { a, b } = await searchParams;
  const [majors, lastResult] = await Promise.all([
    loadMajors(),
    getLastResult(),
  ]);
  const pair = majors && pickPair([a, b], majors, lastResult);
  const details =
    pair && (await loadMajorsByIds(pair.map(({ majorId }) => majorId)));
  const [first, second] = details ?? [];
  if (!pair || !first || !second) {
    return <LoadFailed title="전공 정보를 불러오지 못했어요" />;
  }
  return (
    <>
      <CompareSelects
        majors={majors}
        selected={[first.majorId, second.majorId]}
      />
      <CompareTable majors={[first, second]} lastResult={lastResult} />
      <div className="flex flex-wrap justify-end gap-3">
        <RoadmapLink major={second} variant="secondary" />
        <RoadmapLink major={first} variant="primary" />
      </div>
    </>
  );
}

function RoadmapLink({
  major: { majorId, name },
  variant,
}: {
  major: MajorDetail;
  variant: "primary" | "secondary";
}) {
  return (
    <Link href={ROUTES.roadmap(majorId)} className={buttonStyles(variant, "m")}>
      {name} 로드맵 보기
      <Icon name="arrow-right" />
    </Link>
  );
}
