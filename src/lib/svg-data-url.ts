import "server-only";
import { readFile } from "node:fs/promises";

/** ImageResponse에 넣을 SVG. 멈춘 그림이라 움직임을 만드는 style은 뺀다. */
export async function readSvgDataUrl(path: string): Promise<string> {
  const svg = (await readFile(path, "utf8")).replace(
    /<style>[^<]*<\/style>/,
    "",
  );
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}
