import { Skeleton, SkeletonBox } from "@/components/ui/skeleton";

export function ResultSkeleton() {
  return (
    <Skeleton label="결과를 불러오는 중" className="flex flex-col gap-8">
      <SkeletonBox className="h-100" />
      <div className="grid gap-6 xl:grid-cols-2">
        <SkeletonBox className="h-84.5" />
        <SkeletonBox className="h-84.5" />
      </div>
    </Skeleton>
  );
}
