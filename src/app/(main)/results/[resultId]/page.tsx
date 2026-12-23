import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { LoadFailed } from "@/components/ui/load-failed";
import { loadResult } from "@/features/results/load-result";
import { getResultName } from "@/features/results/result-name";
import { ResultView } from "@/features/results/result-view";
import { getResult } from "@/lib/api/results";

type Props = PageProps<"/results/[resultId]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { resultId } = await params;
  await connection();
  const result = await getResult(resultId).catch(() => null);
  return {
    title: result
      ? `${getResultName(result.top[0].majorId, result.top[0].name)} 추천 결과`
      : "검사 결과",
    // 링크를 받은 사람만 보는 화면이라 검색에 나오지 않게 한다.
    robots: { index: false },
  };
}

export default function ResultPage({ params }: Props) {
  return (
    <Suspense fallback={<ResultSkeleton />}>
      <Result params={params} />
    </Suspense>
  );
}

async function Result({ params }: Pick<Props, "params">) {
  const { resultId } = await params;
  // 지운 결과가 남지 않도록 미리 렌더링하지 않고 요청이 올 때 읽는다.
  await connection();
  const data = await loadResult(resultId);
  if (data === "failed") {
    return <LoadFailed title="검사 결과를 불러오지 못했어요" />;
  }
  if (!data) notFound();
  return <ResultView {...data} />;
}

function ResultSkeleton() {
  return (
    <div
      role="status"
      aria-label="결과를 불러오는 중"
      className="flex animate-pulse flex-col gap-8 motion-reduce:animate-none"
    >
      <div className="h-28.25 max-w-105 rounded-lg bg-disabled" />
      <div className="grid gap-6 xl:grid-cols-2">
        <div className="h-84.5 rounded-lg bg-disabled" />
        <div className="h-84.5 rounded-lg bg-disabled" />
      </div>
    </div>
  );
}
