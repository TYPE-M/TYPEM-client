/** ImageResponse는 color-mix를 모르므로 색을 흰색에 직접 섞는다. */
export function tint(hex: string, percent: number): string {
  const channels = [1, 3, 5].map((start) => {
    const value = parseInt(hex.slice(start, start + 2), 16);
    return Math.round(255 - ((255 - value) * percent) / 100);
  });
  return `rgb(${channels.join(", ")})`;
}
