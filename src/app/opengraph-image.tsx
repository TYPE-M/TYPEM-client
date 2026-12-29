import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "TYPE:M | 전공 고민, 질문 몇 개로 끝!";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** 링크를 보냈을 때 나오는 미리보기 이미지. 소개 영상의 마지막 장면이다. */
export default async function OpenGraphImage() {
  const image = await readFile(join(process.cwd(), "src/app/link-preview.png"));
  return new Response(new Uint8Array(image), {
    headers: { "Content-Type": contentType },
  });
}
