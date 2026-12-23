import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getActiveTest } from "@/features/assessment/active-test";
import { LoadFailed } from "@/components/ui/load-failed";
import { ResumeCard } from "@/features/home/home-cards";
import { HomeView } from "@/features/home/home-view";
import { ROUTES } from "@/lib/routes";

export const metadata: Metadata = { title: "검사 이어하기" };

export default function ResumePage() {
  return (
    <HomeView
      card={
        <Suspense fallback={<div className="h-[106px]" />}>
          <Resume />
        </Suspense>
      }
    />
  );
}

async function Resume() {
  const active = await getActiveTest();
  if (active === "failed")
    return <LoadFailed title="풀던 검사를 불러오지 못했어요" />;
  if (!active) redirect(ROUTES.home);
  return <ResumeCard state={active.state} />;
}
