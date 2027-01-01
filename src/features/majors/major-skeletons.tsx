import { Skeleton, SkeletonBox } from "@/components/ui/skeleton";

const LABEL = "전공 정보를 불러오는 중";

/** 전공 상세의 머리글, 글 카드, 옆 카드 자리 */
export function MajorDetailSkeleton() {
  return (
    <Skeleton label={LABEL} className="flex flex-col gap-6">
      <SkeletonBox className="h-88" />
      <div className="flex flex-col gap-6 xl:flex-row xl:items-start">
        <SkeletonBox className="h-150 xl:flex-1" />
        <SkeletonBox className="h-80 xl:w-105" />
      </div>
    </Skeleton>
  );
}

/** 전공 카드가 놓일 자리 */
export function MajorCardsSkeleton({ count }: { count: number }) {
  return (
    <Skeleton
      label={LABEL}
      className="grid gap-6 lg:grid-cols-2 2xl:grid-cols-3"
    >
      {Array.from({ length: count }, (_, index) => (
        <SkeletonBox key={index} className="h-100" />
      ))}
    </Skeleton>
  );
}

/** 전공 선택 칸 두 개와 비교표 자리 */
export function CompareSkeleton() {
  return (
    <Skeleton label={LABEL} className="flex flex-col gap-8">
      <div className="grid gap-6 sm:grid-cols-2">
        <SkeletonBox className="h-21" />
        <SkeletonBox className="h-21" />
      </div>
      <SkeletonBox className="h-120" />
    </Skeleton>
  );
}
