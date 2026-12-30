import { Panel } from "@/components/ui/panel";
import { ResourceLink } from "@/features/roadmap/resource-link";
import { getRoadmap } from "@/lib/api/majors";

/** 추천 전공의 로드맵. 여기서는 체크하지 않고 훑어보기만 한다. */
export async function ResultRoadmap({ majorId }: { majorId: string }) {
  const roadmap = await getRoadmap(majorId).catch((error) => {
    console.error("로드맵을 불러오지 못했습니다.", error);
    return "failed" as const;
  });
  if (roadmap === "failed") return <Panel>로드맵을 불러오지 못했어요.</Panel>;
  if (!roadmap?.stages.length) return <Panel>아직 로드맵이 없어요.</Panel>;
  return (
    <Panel>
      <ol className="flex flex-col gap-8">
        {roadmap.stages.map(({ stage, title, items }) => (
          <li key={stage} className="flex gap-4 sm:gap-6">
            <span aria-hidden className="w-6 text-heading-2 text-brand">
              {stage}
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="py-2.5 text-title-m">{title}</h3>
              <ul>
                {items.map(({ itemId, text, resource }) => (
                  <li
                    key={itemId}
                    className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-default py-4 last:border-b-0"
                  >
                    {text}
                    {resource && <ResourceLink resource={resource} />}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Panel>
  );
}
