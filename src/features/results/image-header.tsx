import { getFullName } from "@/features/majors/major-name";
import type { MajorDetail } from "@/lib/api/types";
import { IMAGE_COLORS, IMAGE_PILL } from "./image-styles";

/** 결과 이미지 맨 위의 추천 전공 이름과 서비스 이름 */
export function ImageHeader({ major }: { major: MajorDetail }) {
  return (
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
            ...IMAGE_PILL,
            padding: "4px 14px",
            border: `1px solid ${IMAGE_COLORS.border}`,
            background: IMAGE_COLORS.surface,
            color: IMAGE_COLORS.brand,
            fontWeight: 500,
          }}
        >
          최종 추천 결과
        </div>
        <div style={{ fontSize: 55, fontWeight: 500, lineHeight: 1.2 }}>
          {getFullName(major)}
        </div>
      </div>
      <div style={{ fontSize: 22, fontWeight: 500, color: IMAGE_COLORS.brand }}>
        TYPE:M
      </div>
    </div>
  );
}
