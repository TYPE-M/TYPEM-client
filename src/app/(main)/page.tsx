import { Suspense } from "react";
import { LoginToast } from "@/features/auth/login-toast";
import { LoginCard, StartCard } from "@/features/home/home-cards";
import { HomeView } from "@/features/home/home-view";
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
