import "server-only";
import { ImageResponse } from "next/og";
import { readPretendard } from "@/lib/pretendard";
import { ImageFitCard } from "./image-fit-card";
import { ImageHeader } from "./image-header";
import { ImageIntroCard } from "./image-intro-card";
import { IMAGE_COLORS } from "./image-styles";
import type { ResultWithMajor } from "./load-result";

const SIZE = { width: 1484, height: 640 };

/** 결과 화면의 제목과 카드 두 장을 담은 PNG */
export async function createResultImage({
  result,
  major,
}: ResultWithMajor): Promise<ImageResponse> {
  const [regular, medium] = await Promise.all([
    readPretendard("Regular"),
    readPretendard("Medium"),
  ]);
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        gap: 32,
        padding: 40,
        background: IMAGE_COLORS.page,
        color: IMAGE_COLORS.title,
        fontFamily: "Pretendard",
        fontSize: 16,
        lineHeight: 1.45,
        wordBreak: "keep-all",
      }}
    >
      <ImageHeader major={major} />
      <div style={{ flex: 1, display: "flex", gap: 24 }}>
        <ImageIntroCard major={major} />
        <ImageFitCard top={result.top} />
      </div>
    </div>,
    {
      ...SIZE,
      fonts: [
        { name: "Pretendard", data: regular, weight: 400, style: "normal" },
        { name: "Pretendard", data: medium, weight: 500, style: "normal" },
      ],
      headers: { "Cache-Control": "no-store" },
    },
  );
}
