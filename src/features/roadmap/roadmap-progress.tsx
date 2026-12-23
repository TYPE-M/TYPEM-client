export function RoadmapProgress({
  name,
  doneCount,
  totalCount,
}: {
  name: string;
  doneCount: number;
  totalCount: number;
}) {
  return (
    <div className="flex flex-col gap-3 pt-5">
      <p className="flex justify-between gap-4 text-title-m">
        {name}
        <span className="shrink-0 text-brand">
          {doneCount} / {totalCount}
        </span>
      </p>
      {/* 숫자는 위에 글자로도 나오므로 막대는 꾸밈으로만 쓴다. */}
      <div
        aria-hidden
        className="h-3 overflow-hidden rounded-full bg-track shadow-inset"
      >
        <div
          className="h-full rounded-full bg-brand transition-[width] duration-300 motion-reduce:transition-none"
          style={{ width: `${(doneCount / totalCount) * 100}%` }}
        />
      </div>
    </div>
  );
}
