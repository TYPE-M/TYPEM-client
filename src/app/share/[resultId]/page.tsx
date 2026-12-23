import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { LoadFailed } from "@/components/ui/load-failed";
import { loadResult } from "@/features/results/load-result";
import { getResultName } from "@/features/results/result-name";
import { ResultSkeleton } from "@/features/results/result-skeleton";
import { SharedResultView } from "@/features/results/shared-result-view";
import { getResult } from "@/lib/api/results";

type Props = PageProps<"/share/[resultId]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { resultId } = await params;
  await connection();
  const result = await getResult(resultId).catch(() => null);
  const title = result
    ? `친구의 추천 전공은 ${getResultName(result.top[0].majorId, result.top[0].name)}`
    : "친구의 검사 결과";
  const description = "나에게 맞는 전공도 TYPE:M에서 찾아보세요.";
  return {
    title,
    description,
    openGraph: { title, description, siteName: "TYPE:M" },
    // 링크를 받은 사람만 보는 화면이라 검색에 나오지 않게 한다.
    robots: { index: false },
  };
}

export default function SharePage({ params }: Props) {
  return (
    <Suspense fallback={<ResultSkeleton />}>
      <SharedResult params={params} />
    </Suspense>
  );
}

async function SharedResult({ params }: Pick<Props, "params">) {
  const { resultId } = await params;
  // 지운 결과가 남지 않도록 미리 렌더링하지 않고 요청이 올 때 읽는다.
  await connection();
  const data = await loadResult(resultId);
  if (data === "failed") {
    return <LoadFailed title="검사 결과를 불러오지 못했어요" />;
  }
  if (!data) notFound();
  return <SharedResultView {...data} />;
}
