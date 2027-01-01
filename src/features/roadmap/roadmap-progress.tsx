import { Bar } from "@/components/ui/bar";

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
      <Bar percent={(doneCount / totalCount) * 100} />
    </div>
  );
}
