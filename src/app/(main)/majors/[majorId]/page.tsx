import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { LoadFailed } from "@/components/ui/load-failed";
import { MajorDetailView } from "@/features/majors/major-detail-view";
import { loadMajor } from "@/features/majors/load-majors";
import { getFullName } from "@/features/majors/major-name";
import { MajorDetailSkeleton } from "@/features/majors/major-skeletons";

type Props = PageProps<"/majors/[majorId]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { majorId } = await params;
  const major = await loadMajor(majorId);
  if (!major || major === "failed") return { title: "전공" };
  return {
    title: getFullName(major),
    description: major.description ?? undefined,
  };
}

export default function MajorPage({ params }: Props) {
  return (
    <Suspense fallback={<MajorDetailSkeleton />}>
      <Major params={params} />
    </Suspense>
  );
}

async function Major({ params }: Pick<Props, "params">) {
  const { majorId } = await params;
  const major = await loadMajor(majorId);
  if (major === "failed") {
    return <LoadFailed title="전공 정보를 불러오지 못했어요" />;
  }
  if (!major) notFound();
  return <MajorDetailView major={major} />;
}
