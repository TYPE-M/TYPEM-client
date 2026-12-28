import { Suspense } from "react";
import { getActiveTest } from "@/features/assessment/active-test";
import { LoginToast } from "@/features/auth/login-toast";
import { LoginCard, ResumeCard, StartCard } from "@/features/home/home-cards";
import { HomeFaq, HomeView } from "@/features/home/home-view";
import { getViewer } from "@/lib/auth/viewer";

export default function HomePage() {
  return (
    <>
      <HomeView
        card={
          <Suspense fallback={<div className="h-45" />}>
            <MainCards />
          </Suspense>
        }
        faq={
          <Suspense>
            <StudentFaq />
          </Suspense>
        }
      />
      <Suspense>
        <LoginToast />
      </Suspense>
    </>
  );
}

async function MainCards() {
  const [viewer, active] = await Promise.all([getViewer(), getActiveTest()]);
  const resumable = active !== null && active !== "failed";
  return (
    <>
      {!viewer && <LoginCard />}
      {resumable && <ResumeCard state={active.state} />}
      {viewer && !resumable && <StartCard />}
    </>
  );
}

async function StudentFaq() {
  return (await getViewer()) && <HomeFaq />;
}
