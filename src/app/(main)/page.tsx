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
            <MainCard />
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

async function MainCard() {
  const [viewer, active] = await Promise.all([getViewer(), getActiveTest()]);
  if (!viewer) return <LoginCard />;
  if (!active || active === "failed") return <StartCard />;
  return <ResumeCard state={active.state} />;
}

async function StudentFaq() {
  return (await getViewer()) && <HomeFaq />;
}
