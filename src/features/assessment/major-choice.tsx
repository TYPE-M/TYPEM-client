import { buttonStyles } from "@/components/ui/button";
import { MAJOR_MAKES } from "@/features/majors/major-makes";
import { getFullName } from "@/features/majors/major-name";
import type { MajorChoice } from "@/lib/api/types";
import { ChoiceCard, ChoiceView } from "./choice-view";

/** 1순위와 점수가 비슷한 전공이 있어서 직접 고르는 화면 */
export function MajorChoiceView({
  candidates,
  disabled,
  onChoose,
  onSkip,
}: {
  candidates: MajorChoice["candidates"];
  disabled: boolean;
  onChoose: (majorId: string) => void;
  /** 고르지 않고 점수 순서대로 결과를 볼 때 */
  onSkip: () => void;
}) {
  return (
    <ChoiceView
      step="세부 분석 완료"
      title="점수가 비슷한 전공이 있어요"
      description="가장 끌리는 전공을 고르면 1순위로 추천해드려요."
    >
      <div
        className={`grid w-full gap-4 ${
          candidates.length > 2
            ? "max-w-300 lg:grid-cols-3"
            : "max-w-225 md:grid-cols-2"
        }`}
      >
        {candidates.map((major) => (
          <ChoiceCard
            key={major.majorId}
            title={getFullName(major)}
            disabled={disabled}
            onChoose={() => onChoose(major.majorId)}
          >
            {MAJOR_MAKES[major.majorId]}
          </ChoiceCard>
        ))}
      </div>
      <button
        type="button"
        disabled={disabled}
        onClick={onSkip}
        className={buttonStyles("secondary", "m")}
      >
        고르지 않고 결과 보기
      </button>
    </ChoiceView>
  );
}
