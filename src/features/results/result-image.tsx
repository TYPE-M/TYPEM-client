import "server-only";
import type { CSSProperties } from "react";
import { ImageResponse } from "next/og";
import { getFullName } from "@/features/majors/major-name";
import { readPretendard } from "@/lib/pretendard";
import { fitLines } from "./fit-lines";
import type { ResultWithMajor } from "./load-result";

const SIZE = { width: 1484, height: 640 };
/** 선배 조언이 카드 밖으로 나가지 않는 크기 */
const ADVICE = { fontSize: 18, lineHeight: 26, width: 624, maxLines: 8 };
const RANK_COLORS = ["#003b7a", "#7fa5d0", "#b5cce6"];

// ImageResponse는 Tailwind 토큰을 읽지 못해서 globals.css의 값을 옮겨 적는다.
const CARD: CSSProperties = {
  flex: 1,
  display: "flex",
  flexDirection: "column",
  padding: 32,
  border: "1px solid #d7e1ec",
  borderRadius: 22,
  background: "#ffffff",
  boxShadow: "0 18px 36px rgba(10, 42, 82, 0.09)",
};
const PILL: CSSProperties = { display: "flex", borderRadius: 100 };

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
        background: "#fcfdff",
        color: "#111827",
        fontFamily: "Pretendard",
        fontSize: 16,
        lineHeight: 1.45,
        wordBreak: "keep-all",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: 14,
          }}
        >
          <div
            style={{
              ...PILL,
              padding: "4px 14px",
              border: "1px solid #d7e1ec",
              background: "#ffffff",
              color: "#003b7a",
              fontWeight: 500,
            }}
          >
            최종 추천 결과
          </div>
          <div style={{ fontSize: 55, fontWeight: 500, lineHeight: 1.2 }}>
            {getFullName(major)}
          </div>
        </div>
        <div style={{ fontSize: 22, fontWeight: 500, color: "#003b7a" }}>
          TYPE:M
        </div>
      </div>
      <div style={{ flex: 1, display: "flex", gap: 24 }}>
        <div style={{ ...CARD, justifyContent: "space-between" }}>
          <div style={{ fontSize: 20, fontWeight: 500 }}>
            {major.description}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div style={{ color: "#4a566b" }}>핵심 기술</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {major.coreSkills.map((skill) => (
                <div
                  key={skill}
                  style={{
                    ...PILL,
                    padding: "4px 14px",
                    background: "#f3f7fb",
                    color: "#4a566b",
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
                color: "#4a566b",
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
        <div style={{ ...CARD, justifyContent: "space-between" }}>
          <div style={{ fontSize: 20, fontWeight: 500 }}>전공 적합도 TOP 3</div>
          {result.top.map(({ majorId, name, fit }, index) => (
            <div
              key={majorId}
              style={{ display: "flex", flexDirection: "column", gap: 10 }}
            >
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <div>{`${index + 1}순위 · ${getFullName({ majorId, name })}`}</div>
                <div style={{ fontWeight: 500 }}>{`${fit}%`}</div>
              </div>
              <div style={{ ...PILL, height: 12, background: "#f3f7fb" }}>
                <div
                  style={{
                    ...PILL,
                    width: `${fit}%`,
                    background: RANK_COLORS[index],
                  }}
                />
              </div>
            </div>
          ))}
          <div style={{ fontSize: 14, color: "#4a566b" }}>
            ※ 1순위와 2, 3순위의 점수 차이가 크지 않다면, 해당 전공들도 함께
            고려해보세요.
          </div>
        </div>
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
