import "server-only";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

/** ImageResponse로 만드는 이미지에 넣을 글꼴 */
export function readPretendard(weight: "Regular" | "Medium" | "Black") {
  return readFile(
    join(
      process.cwd(),
      `node_modules/pretendard/dist/public/static/Pretendard-${weight}.otf`,
    ),
  );
}
