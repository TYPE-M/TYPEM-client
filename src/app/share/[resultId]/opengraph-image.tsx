import OpenGraphImage from "@/app/opengraph-image";
import { getResultName } from "@/features/results/result-name";
import { getResult } from "@/lib/api/results";
import { createPreviewImage } from "@/lib/preview-image";

export const alt = "TYPE:M 전공 추천 결과";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** 추천 전공 이름이 나오는 미리보기 이미지. 결과를 읽지 못하면 기본 이미지를 준다. */
export default async function ShareImage({
  params,
}: {
  params: Promise<{ resultId: string }>;
}) {
  const { resultId } = await params;
  const result = await getResult(resultId).catch(() => null);
  if (!result) return OpenGraphImage();
  const { majorId, name } = result.top[0];
  return createPreviewImage(
    <div style={{ fontSize: 40, color: "#4a566b" }}>친구의 추천 전공은</div>,
    <div
      style={{
        marginTop: 12,
        fontSize: 92,
        fontWeight: 900,
        color: "#003b7a",
        textAlign: "center",
      }}
    >
      {getResultName(majorId, name)}
    </div>,
    <div style={{ marginTop: 44, fontSize: 32, color: "#111827" }}>
      TYPE:M에서 나에게 맞는 전공도 찾아보세요
    </div>,
  );
}
