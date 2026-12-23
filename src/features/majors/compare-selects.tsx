"use client";

import { startTransition, useOptimistic } from "react";
import { useRouter } from "next/navigation";
import { Select } from "@/components/ui/select";
import type { MajorSummary } from "@/lib/api/types";
import { ROUTES } from "@/lib/routes";
import { TRACK_NAMES, TRACKS } from "./tracks";

/** 고른 두 전공은 주소에 남아서 링크로 공유할 수 있다. */
export function CompareSelects({
  majors,
  selected,
}: {
  majors: MajorSummary[];
  selected: [string, string];
}) {
  const router = useRouter();
  // 새 표를 불러오는 동안에도 방금 고른 전공이 보이게 한다.
  const [[first, second], setSelected] = useOptimistic(selected);

  function select(next: [string, string]) {
    startTransition(() => {
      setSelected(next);
      router.replace(ROUTES.compareMajors(...next), { scroll: false });
    });
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <MajorSelect
        name="비교할 전공 1"
        majors={majors}
        value={first}
        other={second}
        onSelect={(majorId) => select([majorId, second])}
      />
      <MajorSelect
        name="비교할 전공 2"
        majors={majors}
        value={second}
        other={first}
        onSelect={(majorId) => select([first, majorId])}
      />
    </div>
  );
}

function MajorSelect({
  name,
  majors,
  value,
  other,
  onSelect,
}: {
  /** 화면에는 둘 다 "비교할 전공"으로 보여서 스크린 리더가 구분할 이름을 따로 준다. */
  name: string;
  majors: MajorSummary[];
  value: string;
  /** 다른 쪽에서 고른 전공은 다시 고를 수 없다. */
  other: string;
  onSelect: (majorId: string) => void;
}) {
  return (
    <Select
      label="비교할 전공"
      aria-label={name}
      value={value}
      onChange={(event) => onSelect(event.target.value)}
    >
      {TRACKS.map((track) => (
        <optgroup key={track} label={TRACK_NAMES[track]}>
          {majors
            .filter((major) => major.track === track)
            .map(({ majorId, name }) => (
              <option
                key={majorId}
                value={majorId}
                disabled={majorId === other}
              >
                {name}
              </option>
            ))}
        </optgroup>
      ))}
    </Select>
  );
}
