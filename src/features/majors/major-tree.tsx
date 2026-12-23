import type { ReactNode } from "react";
import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { Count } from "@/components/ui/tag";
import type { MajorSummary, Track } from "@/lib/api/types";
import { ROUTES } from "@/lib/routes";
import { loadMajors } from "./load-majors";
import { TRACK_NAMES } from "./tracks";

const VISIBLE_MAJORS = 3;

export async function MajorTree() {
  const majors = await loadMajors();
  if (!majors) {
    return (
      <TreeBox>
        <p className="px-2.5 py-1.5 text-body-s text-body">
          전공 목록을 불러오지 못했어요.
        </p>
      </TreeBox>
    );
  }
  return (
    <TreeBox>
      <TrackFolder track="GENERAL" majors={majors} defaultOpen />
      <TrackFolder track="SKILL" majors={majors} />
    </TreeBox>
  );
}

export function MajorTreeSkeleton() {
  return (
    <TreeBox>
      <div className="h-55" />
    </TreeBox>
  );
}

function TreeBox({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col gap-0.5 rounded-md border border-default bg-surface px-2 py-2.5">
      {children}
    </div>
  );
}

function TrackFolder({
  track,
  majors,
  defaultOpen = false,
}: {
  track: Track;
  majors: MajorSummary[];
  defaultOpen?: boolean;
}) {
  const trackMajors = majors.filter((major) => major.track === track);
  return (
    <details open={defaultOpen}>
      <summary className="flex cursor-pointer list-none items-center gap-2.5 rounded-sm px-2.5 py-1.5 hover:bg-subtle">
        <Icon name="folder" size={20} />
        <span className="flex-1">{TRACK_NAMES[track]}</span>
        <Count>{trackMajors.length}</Count>
      </summary>
      <ul className="mt-0.5 flex flex-col gap-0.5">
        {trackMajors.slice(0, VISIBLE_MAJORS).map((major) => (
          <TreeLink key={major.majorId} href={ROUTES.major(major.majorId)}>
            {major.name}
          </TreeLink>
        ))}
        {trackMajors.length > VISIBLE_MAJORS && (
          <TreeLink href={ROUTES.majors(track)}>더 보기</TreeLink>
        )}
      </ul>
    </details>
  );
}

function TreeLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <li>
      <Link
        href={href}
        className="block rounded-sm py-1.5 pr-2.5 pl-10 text-body hover:bg-subtle"
      >
        {children}
      </Link>
    </li>
  );
}
