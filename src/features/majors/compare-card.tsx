import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import type { MajorDetail } from "@/lib/api/types";
import { ROUTES } from "@/lib/routes";
import { DETAIL_CARD } from "./detail-card-styles";
import { pickMajorsToCompare } from "./fit";
import { loadMajors } from "./load-majors";

/** 배우는 내용이 비슷한 전공으로 이어 준다. */
export async function CompareCard({ major }: { major: MajorDetail }) {
  const others = pickMajorsToCompare(major, (await loadMajors()) ?? []);
  const [first] = others;
  if (!first) return null;
  return (
    <section aria-labelledby="compare-title" className={DETAIL_CARD}>
      <h2 id="compare-title" className="text-title-m">
        비교해 볼 전공
      </h2>
      <ul className="flex flex-col gap-5">
        {others.map(({ majorId, name, description }) => (
          <li key={majorId}>
            <Link
              href={ROUTES.major(majorId)}
              className="group flex items-center gap-3"
            >
              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="text-label-l group-hover:text-brand">
                  {name}
                </span>
                <span className="text-caption-m text-body">{description}</span>
              </span>
              <Icon name="chevron-right" />
            </Link>
          </li>
        ))}
      </ul>
      <Link
        href={ROUTES.compareMajors(major.majorId, first.majorId)}
        className={buttonStyles("secondary", "m")}
      >
        전공 비교하기
        <Icon name="arrow-right" />
      </Link>
    </section>
  );
}
