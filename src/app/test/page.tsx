import type { Metadata } from "next";
import { Suspense } from "react";
import { Window } from "@/components/shell/window";
import { WindowContent } from "@/components/shell/window-content";
import { startTestAction } from "@/features/assessment/actions";
import { getActiveTest } from "@/features/assessment/active-test";
import { LoadFailed } from "@/components/ui/load-failed";
import { TestRunner } from "@/features/assessment/test-runner";
import { TestSkeleton, WaitingView } from "@/features/assessment/waiting-view";

export const metadata: Metadata = {
  title: "검사",
  // 열면 바로 새 검사가 시작되므로 검색에서는 메인으로 들어오게 한다.
  robots: { index: false },
};

export default function TestPage({ searchParams }: PageProps<"/test">) {
  return (
    <Window>
      <WindowContent>
        <div className="flex flex-col items-center gap-11">
          <Suspense
            fallback={<TestSkeleton message="검사를 준비하고 있어요" />}
          >
            <Test searchParams={searchParams} />
          </Suspense>
        </div>
      </WindowContent>
    </Window>
  );
}

async function Test({
  searchParams,
}: Pick<PageProps<"/test">, "searchParams">) {
  const { restart } = await searchParams;
  const active = restart ? null : await getActiveTest();
  // 여기서 새 검사를 시작하면 풀던 검사를 잃는다.
  if (active === "failed")
    return <LoadFailed title="풀던 검사를 불러오지 못했어요" />;
  if (!active) {
    return (
      <WaitingView
        message="검사를 준비하고 있어요"
        failedMessage="검사를 시작하지 못했어요"
        action={startTestAction}
      />
    );
  }
  return (
    <TestRunner
      key={active.testId}
      testId={active.testId}
      initialState={active.state}
    />
  );
}
