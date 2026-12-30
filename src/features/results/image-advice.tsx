import { fitLines } from "./fit-lines";
import { IMAGE_COLORS } from "./image-styles";

/** 선배 조언이 카드 밖으로 나가지 않는 크기 */
const ADVICE = { fontSize: 18, lineHeight: 26, width: 624, maxLines: 8 };

/** 긴 조언은 카드에 들어가는 만큼만 보여준다. */
export function ImageAdvice({ advice }: { advice: string }) {
  // ImageResponse는 keep-all과 함께 쓰면 줄바꿈 문자를 무시해서 문단마다 나눈다.
  const paragraphs = fitLines(`“${advice}”`, {
    width: ADVICE.width / ADVICE.fontSize,
    maxLines: ADVICE.maxLines,
  });
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        fontSize: ADVICE.fontSize,
        lineHeight: `${ADVICE.lineHeight}px`,
        color: IMAGE_COLORS.body,
      }}
    >
      {paragraphs.map(({ text, lines }, index) => (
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
  );
}
