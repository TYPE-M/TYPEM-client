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
      // 글자만 누를 수 있으면 휴대폰에서 작아서, 줄 높이만큼 누를 자리를 넓힌다.
      className="-my-2 shrink-0 py-3 pl-3 text-label-s text-brand hover:underline"
    >
      추천 자료
    </a>
  );
}
