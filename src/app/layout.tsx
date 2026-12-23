import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import { Providers } from "@/components/providers";
import "./globals.css";

// Inter에는 한글이 없어서 한글은 Pretendard로 나온다.
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: { default: "TYPE:M | 나만의 전공 매칭", template: "%s | TYPE:M" },
  description: "간단한 질문으로 당신에게 딱 맞는 전공을 추천해드립니다",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={inter.variable}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
