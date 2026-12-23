import type { RoadmapItem } from "@/lib/api/types";

export function ResourceLink({
  resource: { title, url },
}: {
  resource: NonNullable<RoadmapItem["resource"]>;
}) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      title={title}
      aria-label={`추천 자료: ${title} (새 창)`}
      className="shrink-0 text-label-s text-brand hover:underline"
    >
      추천 자료
    </a>
  );
}
