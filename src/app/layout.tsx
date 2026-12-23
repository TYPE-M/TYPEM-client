import type { Metadata } from "next";
import { Providers } from "@/components/providers";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "TYPE:M | 나만의 전공 매칭", template: "%s | TYPE:M" },
  description: "간단한 질문으로 당신에게 딱 맞는 전공을 추천해드립니다",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
