import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { getProgress } from "@/features/assessment/progress";
import type { TestState } from "@/lib/api/types";
import { ROUTES } from "@/lib/routes";
import { HOME_CARD } from "./home-card-styles";
import { RestartButton } from "./restart-button";

export function ResumeCard({ state }: { state: TestState }) {
  const progress = getProgress(state);
  return (
    <section className={`${HOME_CARD} px-6 py-6 sm:px-8`}>
      <div className="flex items-center gap-8">
        <p className="text-heading-2 whitespace-nowrap text-brand">
          {progress.current} / {progress.total}
        </p>
        <div className="flex flex-col gap-1">
          <h2 className="text-title-m">진행하던 검사가 있어요</h2>
          <p className="text-body-s text-body">{getNextStep(state)}</p>
        </div>
      </div>
      <div className="flex gap-2 sm:gap-3">
        <RestartButton />
        <Link
          href={ROUTES.test}
          className={`${buttonStyles("primary", "m")} max-sm:gap-2 max-sm:px-4`}
        >
          이어하기
          <Icon name="arrow-right" />
        </Link>
      </div>
    </section>
  );
}

function getNextStep({ question, progress, majorChoice }: TestState): string {
  if (question) {
    return `${progress.answered + 1}번 문항부터 이어서 풀 수 있어요.`;
  }
  if (majorChoice && !majorChoice.chosen) {
    return "점수가 비슷한 전공 중에서 고르면 결과가 나와요.";
  }
  return "이어서 풀 수 있어요.";
}
