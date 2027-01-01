import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { StepBadge } from "@/components/ui/badge";
import { CARD } from "@/components/ui/card";
import { LoadFailed } from "@/components/ui/load-failed";
import { findFit } from "@/features/majors/fit";
import { loadMajorsByIds } from "@/features/majors/load-majors";
import { MajorCard } from "@/features/majors/major-card";
import { MajorCardsSkeleton } from "@/features/majors/major-skeletons";
import { FitList } from "@/features/results/fit-list";
import { loadResult } from "@/features/results/load-result";

export const metadata: Metadata = {
  title: "세부 전공 안내",
  // 링크를 받은 사람만 보는 화면이라 검색에 나오지 않게 한다.
  robots: { index: false },
};

type Props = PageProps<"/results/[resultId]/majors">;

export default function ResultMajorsPage({ params }: Props) {
  return (
    <Suspense fallback={<MajorCardsSkeleton count={3} />}>
      <ResultMajors params={params} />
    </Suspense>
  );
}

async function ResultMajors({ params }: Pick<Props, "params">) {
  const { resultId } = await params;
  await connection();
  const data = await loadResult(resultId);
  if (!data) notFound();
  const majors =
    data !== "failed" &&
    (await loadMajorsByIds(data.result.top.map(({ majorId }) => majorId)));
  if (data === "failed" || !majors) {
    return <LoadFailed title="추천 전공을 불러오지 못했어요" />;
  }
  const { result } = data;
  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col items-start gap-3.5">
        <StepBadge>세부 전공 안내</StepBadge>
        <h1 className="text-heading-3 sm:text-heading-2">
          내 적합도부터 다시 확인해볼까요?
        </h1>
      </header>
      <section
        aria-label="전공 적합도 TOP 3"
        className={`${CARD} px-6 py-7 sm:px-8`}
      >
        <FitList
          top={result.top}
          className="grid gap-x-12 gap-y-5.5 xl:grid-cols-3"
        />
      </section>
      <div className="grid gap-6 lg:grid-cols-2 2xl:grid-cols-3">
        {majors.map((major) => (
          <MajorCard
            key={major.majorId}
            major={major}
            fit={findFit(result, major.majorId)}
          />
        ))}
      </div>
    </div>
  );
}
