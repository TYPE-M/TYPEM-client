import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import type { MyRoadmap } from "@/lib/api/types";
import { ROUTES } from "@/lib/routes";
import { RoadmapProgress } from "./roadmap-progress";

export function MyRoadmaps({ roadmaps }: { roadmaps: MyRoadmap[] | "failed" }) {
  return (
    <section
      aria-labelledby="roadmaps-title"
      className="flex flex-col gap-5 rounded-lg border border-default bg-surface p-6 shadow-card sm:p-8"
    >
      <h2 id="roadmaps-title" className="text-heading-3">
        내 로드맵
      </h2>
      <Content roadmaps={roadmaps} />
    </section>
  );
}

function Content({ roadmaps }: { roadmaps: MyRoadmap[] | "failed" }) {
  if (roadmaps === "failed") {
    return <p className="text-body-m text-body">로드맵을 불러오지 못했어요.</p>;
  }
  if (roadmaps.length === 0) {
    return (
      <div className="flex flex-col items-start gap-5">
        <p className="text-body-m text-body">
          아직 체크한 로드맵이 없어요. 관심 있는 전공의 로드맵을 열어 보세요.
        </p>
        <Link
          href={ROUTES.majors("GENERAL")}
          className={buttonStyles("secondary", "m")}
        >
          전공 둘러보기
          <Icon name="arrow-right" />
        </Link>
      </div>
    );
  }
  return (
    <ul>
      {roadmaps.map(({ majorId, ...progress }) => (
        <li key={majorId}>
          <Link
            href={ROUTES.roadmap(majorId)}
            className="block hover:text-brand"
          >
            <RoadmapProgress {...progress} />
          </Link>
        </li>
      ))}
    </ul>
  );
}
