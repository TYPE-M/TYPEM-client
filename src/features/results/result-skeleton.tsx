export function ResultSkeleton() {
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
