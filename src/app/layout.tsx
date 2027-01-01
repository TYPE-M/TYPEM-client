import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import { SITE_URL } from "@/lib/site-url";
import "./globals.css";

// Inter에는 한글이 없어서 한글은 Pretendard로 나온다.
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  // 공유 미리보기 이미지 주소에 쓴다. 비어 있으면 Next.js가 정한다.
  metadataBase: SITE_URL,
  title: { default: "TYPE:M | 나만의 전공 매칭", template: "%s | TYPE:M" },
  description: "간단한 질문으로 당신에게 딱 맞는 전공을 추천해드립니다",
};

// 휴대폰 주소창을 화면 배경과 같은 색으로 칠한다.
export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
