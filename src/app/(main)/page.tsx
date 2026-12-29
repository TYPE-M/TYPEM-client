import { Suspense } from "react";
import type { Metadata } from "next";
import { alt, size } from "@/app/opengraph-image";
import { getActiveTest } from "@/features/assessment/active-test";
import { LoginToast } from "@/features/auth/login-toast";
import { LoginCard, ResumeCard, StartCard } from "@/features/home/home-cards";
import { HomeFaq } from "@/features/home/home-faq";
import { IntroVideo } from "@/features/home/intro-video";
import { TypeCards } from "@/features/majors/type-cards";
import { getViewer } from "@/lib/auth/viewer";

const { SITE_URL } = process.env;

export const metadata: Metadata = {
  openGraph: {
    type: "video.other",
    siteName: "TYPE:M",
    images: { url: "/opengraph-image", ...size, alt },
    // 디스코드는 링크 미리보기에서 이 영상을 재생한다. Next.js가 영상 주소는 완성해 주지 않는다.
    videos: SITE_URL && {
      url: new URL("/intro/typem.mp4", SITE_URL),
      type: "video/mp4",
      width: 1280,
      height: 720,
    },
  },
};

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
