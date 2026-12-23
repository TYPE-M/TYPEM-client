import "server-only";
import type { ReactNode } from "react";
import { ImageResponse } from "next/og";
import { readPretendard } from "./pretendard";

const SIZE = { width: 1200, height: 630 };

/** 링크를 보냈을 때 나오는 미리보기 이미지. 받은 것을 틀 가운데에 위에서부터 쌓는다. */
export async function createPreviewImage(
  ...lines: ReactNode[]
): Promise<ImageResponse> {
  const [medium, black] = await Promise.all([
    readPretendard("Medium"),
    readPretendard("Black"),
  ]);
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        padding: 40,
        background: "#ffffff",
        fontFamily: "Pretendard",
        fontWeight: 500,
        wordBreak: "keep-all",
      }}
    >
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          border: "2px solid #d7e1ec",
          borderRadius: 40,
          background: "#fcfdff",
          boxShadow: "0 18px 36px rgba(10, 42, 82, 0.09)",
        }}
      >
        {lines}
      </div>
    </div>,
    {
      ...SIZE,
      fonts: [
        { name: "Pretendard", data: medium, weight: 500, style: "normal" },
        { name: "Pretendard", data: black, weight: 900, style: "normal" },
      ],
    },
  );
}
