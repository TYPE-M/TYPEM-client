import type { MajorDetail } from "@/lib/api/types";
import { MAJOR_CONCEPTS } from "./major-concepts";
import { MAJOR_MAKES } from "./major-makes";

/** 전공이 하는 일, 만드는 것, 핵심 개념 */
export function AboutMajor({ major }: { major: MajorDetail }) {
  const makes = MAJOR_MAKES[major.majorId];
  const concepts = MAJOR_CONCEPTS[major.majorId];
  return (
    <div className="flex flex-col gap-5">
      <p className="whitespace-pre-line">{major.detail ?? major.description}</p>
      {makes && (
        <div className="flex flex-col gap-1.5 rounded-md bg-subtle px-5 py-4 text-body-s shadow-inset">
          <h3 className="text-label-m text-brand">이런 걸 만들어요</h3>
          <p>{makes}</p>
        </div>
      )}
      {concepts && (
        <div className="flex flex-col gap-4 pt-2">
          <h3 className="text-title-m">알아두면 좋은 핵심 개념</h3>
          <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {concepts.map(({ name, description }) => (
              <div key={name} className="flex flex-col gap-1">
                <dt className="text-label-l text-brand">{name}</dt>
                <dd className="text-body-s text-body">{description}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
    </div>
  );
}
