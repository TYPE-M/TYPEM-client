import { Suspense } from "react";
import { Tag } from "@/components/ui/tag";
import type { Track } from "@/lib/api/types";
import { loadMajors } from "./load-majors";
import { TRACK_NAMES } from "./tracks";

const TRACK_DESCRIPTIONS: Record<Track, [string, string]> = {
  GENERAL: [
    "실무 역량과 취업을 목표로 하는 전공 과정",
    "협업과 프로젝트 중심의 실전 개발 경험 제공",
  ],
  SKILL: [
    "기능대회 출전과 메달 획득을 목표로 하는",
    "실전 문제 해결과 대회 준비에 특화된 심화 과정",
  ],
};

// 태그는 영어 이름을 쓴다. 여기에 없는 전공은 서버가 준 이름이 나온다.
const TAG_NAMES: Record<string, string> = {
  frontend: "Frontend",
  backend: "Backend",
  uiux: "UI/UX",
  flutter: "Flutter",
  game: "Game Dev",
  security: "Cyber Security",
  network: "IT Network",
  robotics: "Mobile Robotics",
  cloud: "Cloud Computing",
  "mobile-app": "Mobile App Dev",
};

export function TypeCards() {
  return (
    <section>
      <h2 className="text-heading-3">전공 타입</h2>
      <div className="mt-4 grid gap-6 xl:grid-cols-2">
        <TypeCard track="GENERAL" />
        <TypeCard track="SKILL" />
      </div>
    </section>
  );
}

function TypeCard({ track }: { track: Track }) {
  return (
    <article className="flex flex-col gap-4 rounded-lg border border-default bg-surface px-6 py-7 shadow-card sm:px-8">
      <div className="flex items-center justify-between">
        <h3 className="text-heading-3">{TRACK_NAMES[track]}</h3>
        <Suspense>
          <MajorCount track={track} />
        </Suspense>
      </div>
      <p className="text-body-s text-body">
        {TRACK_DESCRIPTIONS[track].map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </p>
      <div className="min-h-[25px]">
        <Suspense>
          <MajorTags track={track} />
        </Suspense>
      </div>
    </article>
  );
}

async function MajorCount({ track }: { track: Track }) {
  const majors = await loadMajors();
  if (!majors) return null;
  const count = majors.filter((major) => major.track === track).length;
  return <span className="text-label-l text-brand">{count}개</span>;
}

async function MajorTags({ track }: { track: Track }) {
  const majors = await loadMajors();
  if (!majors) return null;
  return (
    <ul className="flex flex-wrap gap-2">
      {majors
        .filter((major) => major.track === track)
        .map((major) => (
          <li key={major.majorId} className="flex">
            <Tag>{TAG_NAMES[major.majorId] ?? major.name}</Tag>
          </li>
        ))}
    </ul>
  );
}
