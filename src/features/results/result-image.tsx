import "server-only";
import { ImageResponse } from "next/og";
import { readPretendard } from "@/lib/pretendard";
import { fitLines } from "./fit-lines";
import { ImageFitCard } from "./image-fit-card";
import { ImageHeader } from "./image-header";
import { IMAGE_CARD, IMAGE_COLORS, IMAGE_PILL } from "./image-styles";
import type { ResultWithMajor } from "./load-result";

const SIZE = { width: 1484, height: 640 };
/** 선배 조언이 카드 밖으로 나가지 않는 크기 */
const ADVICE = { fontSize: 18, lineHeight: 26, width: 624, maxLines: 8 };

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
        <div style={{ ...IMAGE_CARD, justifyContent: "space-between" }}>
          <div style={{ fontSize: 20, fontWeight: 500 }}>
            {major.description}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div style={{ color: IMAGE_COLORS.body }}>핵심 기술</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {major.coreSkills.map((skill) => (
                <div
                  key={skill}
                  style={{
                    ...IMAGE_PILL,
                    padding: "4px 14px",
                    background: IMAGE_COLORS.track,
                    color: IMAGE_COLORS.body,
                    fontSize: 14,
                    fontWeight: 500,
                  }}
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>
          {major.seniorAdvice && (
            // ImageResponse는 keep-all과 함께 쓰면 줄바꿈 문자를 무시해서 문단마다 나눈다.
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                fontSize: ADVICE.fontSize,
                lineHeight: `${ADVICE.lineHeight}px`,
                color: IMAGE_COLORS.body,
              }}
            >
              {fitLines(`“${major.seniorAdvice}”`, {
                width: ADVICE.width / ADVICE.fontSize,
                maxLines: ADVICE.maxLines,
              }).map(({ text, lines }, index) => (
                <div
                  key={index}
                  style={{
                    display: "block",
                    lineClamp: lines,
                    minHeight: ADVICE.lineHeight,
                  }}
                >
                  {text}
                </div>
              ))}
            </div>
          )}
        </div>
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
