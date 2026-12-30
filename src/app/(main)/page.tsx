import { Suspense } from "react";
import { getActiveTest } from "@/features/assessment/active-test";
import { LoginToast } from "@/features/auth/login-toast";
import { HomeFaq } from "@/features/home/home-faq";
import { IntroVideo } from "@/features/home/intro-video";
import { LastResultCard } from "@/features/home/last-result-card";
import { LoginCard } from "@/features/home/login-card";
import { ResumeCard } from "@/features/home/resume-card";
import { StartCard } from "@/features/home/start-card";
import { TypeCards } from "@/features/majors/type-cards";
import { getLastResult } from "@/features/results/last-result";
import { getViewer } from "@/lib/auth/viewer";

export default function HomePage() {
  return (
    <>
      <div className="flex flex-col gap-8">
        <header className="flex flex-col gap-1.5">
          <h1 className="text-heading-3 sm:text-heading-2">
            나에게 잘 맞는 전공을 찾아보세요
          </h1>
          <p className="text-body-s text-body sm:text-body-l">
            간단한 질문으로 당신에게 딱 맞는 전공을 추천해드립니다.
          </p>
        </header>
        <Suspense fallback={<div className="h-45" />}>
          <MainCards />
        </Suspense>
        <IntroVideo />
        <TypeCards />
        <Suspense>
          <StudentFaq />
        </Suspense>
      </div>
      <Suspense>
        <LoginToast />
      </Suspense>
    </>
  );
}

async function MainCards() {
  const [viewer, active] = await Promise.all([getViewer(), getActiveTest()]);
  const resumable = active !== null && active !== "failed";
  // 로그인했으면 사이드바의 내 검사 결과에서 볼 수 있다.
  const lastResult = viewer ? null : await getLastResult();
  return (
    <>
      {resumable ? <ResumeCard state={active.state} /> : <StartCard />}
      {lastResult && <LastResultCard result={lastResult} />}
      {!viewer && <LoginCard />}
    </>
  );
}

async function StudentFaq() {
  return (await getViewer()) && <HomeFaq />;
}
