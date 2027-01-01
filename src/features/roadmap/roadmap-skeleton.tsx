import { Skeleton, SkeletonBox } from "@/components/ui/skeleton";

/** 로드맵의 제목, 진행도, 단계 자리 */
export function RoadmapSkeleton() {
  return (
    <Skeleton label="로드맵을 불러오는 중" className="flex flex-col gap-8">
      <SkeletonBox className="h-18 sm:w-120" />
      <SkeletonBox className="h-14" />
      {[1, 2, 3].map((stage) => (
        <SkeletonBox key={stage} className="h-80" />
      ))}
    </Skeleton>
  );
}
