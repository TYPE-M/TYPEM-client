/** 탭에서 누른 키로 옮겨 갈 탭의 번호. 탭을 옮기는 키가 아니면 null이다. */
export function findNextTab(
  key: string,
  index: number,
  count: number,
): number | null {
  switch (key) {
    case "ArrowRight":
      return (index + 1) % count;
    case "ArrowLeft":
      return (index - 1 + count) % count;
    case "Home":
      return 0;
    case "End":
      return count - 1;
    default:
      return null;
  }
}
