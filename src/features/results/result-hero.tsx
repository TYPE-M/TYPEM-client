import type { ReactNode } from "react";
import {
  CHARACTERS,
  CharacterScene,
  getSceneBackground,
} from "@/features/majors/major-character";
import { getFullName } from "@/features/majors/major-name";
import { MajorTitle } from "@/features/majors/major-title";
import { FitList } from "./fit-list";
import type { ResultWithMajor } from "./load-result";

/** 추천 전공을 캐릭터와 함께 크게 알려주는 결과의 첫 화면 */
export function ResultHero({
  result,
  major,
  owner,
  children,
}: ResultWithMajor & {
  /** 결과의 주인을 부르는 말 */
  owner: "당신" | "친구";
  /** 이름 아래에 놓는 버튼 */
  children: ReactNode;
}) {
  const character = CHARACTERS[major.majorId];
  return (
    <header
      style={{ background: getSceneBackground(major.majorId) }}
      className="@container isolate overflow-hidden rounded-lg border border-default shadow-card"
    >
      <div className="grid items-center gap-8 p-6 @2xl:p-8 @4xl:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] @6xl:p-10">
        <div className="flex flex-col items-center gap-2 text-center @6xl:flex-row @6xl:justify-between @6xl:text-left">
          <div className="flex min-w-0 flex-col items-center gap-3 @6xl:items-start">
            <p className="text-title-m text-body">{owner}의 전공 타입은</p>
            <MajorTitle>{getFullName(major)}</MajorTitle>
            {character && (
              <p className="text-heading-3 text-brand">{character.nickname}</p>
            )}
            <div className="mt-4">{children}</div>
          </div>
          <CharacterScene major={major} />
        </div>
        <section
          aria-labelledby="fit-title"
          className="flex flex-col gap-5.5 rounded-lg border border-default bg-surface p-6 shadow-card sm:p-7"
        >
          <h2 id="fit-title" className="text-title-m">
            전공 적합도 TOP 3
          </h2>
          <FitList top={result.top} className="flex flex-col gap-5.5" />
          <p className="text-caption-m text-body">
            ※ 1순위와 2, 3순위의 점수 차이가 크지 않다면, 해당 전공들도 함께
            고려해보세요.
          </p>
        </section>
      </div>
    </header>
  );
}
