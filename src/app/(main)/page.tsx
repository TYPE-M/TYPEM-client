import { Suspense } from "react";
import { LoginToast } from "@/features/auth/login-toast";
import { LoginCard, StartCard } from "@/features/home/home-cards";
import { HomeFaq, HomeView } from "@/features/home/home-view";
import { getViewer } from "@/lib/auth/viewer";

export default function HomePage() {
  return (
    <>
      <HomeView
        card={
          <Suspense fallback={<div className="h-[180px]" />}>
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
  return (await getViewer()) ? <StartCard /> : <LoginCard />;
}

async function StudentFaq() {
  return (await getViewer()) && <HomeFaq />;
}
