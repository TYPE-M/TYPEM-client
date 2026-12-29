import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";

// Inter에는 한글이 없어서 한글은 Pretendard로 나온다.
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  // 공유 미리보기 이미지 주소에 쓴다. 비어 있으면 Next.js가 정한다.
  metadataBase: process.env.SITE_URL
    ? new URL(process.env.SITE_URL)
    : undefined,
  title: { default: "TYPE:M | 나만의 전공 매칭", template: "%s | TYPE:M" },
  description: "간단한 질문으로 당신에게 딱 맞는 전공을 추천해드립니다",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
