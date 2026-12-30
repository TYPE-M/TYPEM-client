import { getFullName } from "@/features/majors/major-name";
import type { TestResult } from "@/lib/api/types";
import { IMAGE_CARD, IMAGE_COLORS, IMAGE_PILL } from "./image-styles";

const RANK_COLORS = ["#003b7a", "#7fa5d0", "#b5cce6"];

/** 결과 이미지 오른쪽의 전공 적합도 */
export function ImageFitCard({ top }: Pick<TestResult, "top">) {
  return (
    <div style={{ ...IMAGE_CARD, justifyContent: "space-between" }}>
      <div style={{ fontSize: 20, fontWeight: 500 }}>전공 적합도 TOP 3</div>
      {top.map(({ majorId, name, fit }, index) => (
        <div
          key={majorId}
          style={{ display: "flex", flexDirection: "column", gap: 10 }}
        >
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <div>{`${index + 1}순위 · ${getFullName({ majorId, name })}`}</div>
            <div style={{ fontWeight: 500 }}>{`${fit}%`}</div>
          </div>
          <div
            style={{
              ...IMAGE_PILL,
              height: 12,
              background: IMAGE_COLORS.track,
            }}
          >
            <div
              style={{
                ...IMAGE_PILL,
                width: `${fit}%`,
                background: RANK_COLORS[index],
              }}
            />
          </div>
        </div>
      ))}
      <div style={{ fontSize: 14, color: IMAGE_COLORS.body }}>
        ※ 1순위와 2, 3순위의 점수 차이가 크지 않다면, 해당 전공들도 함께
        고려해보세요.
      </div>
    </div>
  );
}
