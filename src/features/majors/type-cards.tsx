import { Suspense } from "react";
import Link from "next/link";
import { Tag } from "@/components/ui/tag";
import type { Track } from "@/lib/api/types";
import { ROUTES } from "@/lib/routes";
import { loadMajors } from "./load-majors";
import { TRACK_DESCRIPTIONS, TRACK_NAMES } from "./tracks";

/** 태그에서만 다른 이름을 쓰는 전공 */
const TAG_NAMES: Record<string, string> = { game: "Game Dev" };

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

/** 카드 어디를 눌러도 그 타입의 전공 목록으로 이동한다. */
function TypeCard({ track }: { track: Track }) {
  return (
    <article className="relative flex flex-col gap-4 rounded-lg border border-default bg-surface px-6 py-7 shadow-card transition-[translate] hover:-translate-y-1 motion-reduce:transition-none sm:px-8">
      <div className="flex items-center justify-between">
        <h3 className="text-heading-3">
          <Link
            href={ROUTES.majors(track)}
            className="after:absolute after:inset-0 after:rounded-lg"
          >
            {TRACK_NAMES[track]}
          </Link>
        </h3>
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
      <div className="min-h-6.25">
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
