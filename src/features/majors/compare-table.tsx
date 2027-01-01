import type { ReactNode } from "react";
import Link from "next/link";
import { CARD } from "@/components/ui/card";
import type { MajorDetail, TestResult } from "@/lib/api/types";
import { ROUTES } from "@/lib/routes";
import { findFit } from "./fit";
import { MAJOR_CONCEPTS } from "./major-concepts";
import { MAJOR_MAKES } from "./major-makes";

type Majors = [MajorDetail, MajorDetail];

export function CompareTable({
  majors,
  lastResult,
}: {
  majors: Majors;
  /** 마지막 검사 결과. 없으면 적합도를 보여주지 않는다. */
  lastResult: TestResult | null;
}) {
  const fits = majors.map(({ majorId }) => findFit(lastResult, majorId));
  return (
    <section aria-label="비교 결과" className={`${CARD} p-6 sm:p-8`}>
      {/* 좁은 화면에서 제목 칸을 윗줄로 올리려고 grid를 쓴다. grid는 표의 의미를 없애서 role을 직접 적는다. */}
      <div role="table" aria-label="전공 비교표">
        <div role="row" className={ROW}>
          <span role="columnheader" className="sr-only sm:not-sr-only">
            <span className="sr-only">항목</span>
          </span>
          {majors.map(({ majorId, name }) => (
            <span
              key={majorId}
              role="columnheader"
              className="text-heading-3 sm:text-heading-2"
            >
              <Link href={ROUTES.major(majorId)} className="hover:text-brand">
                {name}
              </Link>
            </span>
          ))}
        </div>
        {/* 둘 다 점수가 없으면 빈 줄이 되어서 넣지 않는다. */}
        {fits.some((fit) => fit) && (
          <CompareRow
            title="내 적합도"
            majors={majors}
            render={(major) => {
              const fit = fits[majors.indexOf(major)];
              return fit && `${fit.percent}% (${fit.rank}순위)`;
            }}
          />
        )}
        <CompareRow
          title="하는 일"
          majors={majors}
          render={(major) => major.description}
        />
        <CompareRow
          title="핵심 기술"
          majors={majors}
          render={(major) => major.coreSkills.join(", ")}
        />
        <CompareRow
          title="이런 걸 만들어요"
          majors={majors}
          render={(major) => MAJOR_MAKES[major.majorId]}
        />
        <CompareRow
          title="핵심 개념"
          majors={majors}
          render={(major) =>
            MAJOR_CONCEPTS[major.majorId]?.map(({ name }) => name).join(", ")
          }
        />
      </div>
    </section>
  );
}

const ROW =
  "grid grid-cols-2 gap-x-6 gap-y-2 py-5 sm:grid-cols-[9.25rem_1fr_1fr]";

function CompareRow({
  title,
  majors,
  render,
}: {
  title: string;
  majors: Majors;
  render: (major: MajorDetail) => ReactNode;
}) {
  return (
    <div role="row" className={`${ROW} border-t border-default`}>
      <span
        role="rowheader"
        className="col-span-2 text-label-l text-brand sm:col-span-1"
      >
        {title}
      </span>
      {majors.map((major) => (
        <span
          key={major.majorId}
          role="cell"
          className="text-body-s sm:text-body-m"
        >
          {render(major) || "-"}
        </span>
      ))}
    </div>
  );
}
