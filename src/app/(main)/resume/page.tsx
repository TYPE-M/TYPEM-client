import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ResumeCard } from "@/features/home/home-cards";
import { HomeView } from "@/features/home/home-view";
import { getViewer } from "@/lib/auth/viewer";
import { ROUTES } from "@/lib/routes";

export const metadata: Metadata = { title: "검사 이어하기" };

export default async function ResumePage() {
  const viewer = await getViewer();
  if (!viewer?.testProgress) redirect(ROUTES.home);
  return <HomeView card={<ResumeCard progress={viewer.testProgress} />} />;
}
