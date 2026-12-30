import type { MajorDetail } from "@/lib/api/types";
import { ImageAdvice } from "./image-advice";
import { IMAGE_CARD, IMAGE_COLORS, IMAGE_PILL } from "./image-styles";

/** 결과 이미지 왼쪽의 추천 전공 소개 */
export function ImageIntroCard({ major }: { major: MajorDetail }) {
  return (
    <div style={{ ...IMAGE_CARD, justifyContent: "space-between" }}>
      <div style={{ fontSize: 20, fontWeight: 500 }}>{major.description}</div>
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
      {major.seniorAdvice && <ImageAdvice advice={major.seniorAdvice} />}
    </div>
  );
}
