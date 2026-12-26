import OpenGraphImage from "@/app/opengraph-image";
import { createCharacterPreview } from "@/features/results/character-preview";
import { getResult } from "@/lib/api/results";

export const alt = "TYPE:M 전공 추천 결과";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** 추천 전공과 캐릭터가 나오는 미리보기 이미지. 결과를 읽지 못하면 기본 이미지를 준다. */
export default async function ShareImage({
  params,
}: {
  params: Promise<{ resultId: string }>;
}) {
  const { resultId } = await params;
  const result = await getResult(resultId).catch(() => null);
  return result ? createCharacterPreview(result.top[0]) : OpenGraphImage();
}
