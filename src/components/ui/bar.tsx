/** 얼마나 찼는지 보여주는 막대. 숫자는 옆에 글자로도 나오므로 꾸밈으로만 쓴다. */
export function Bar({
  percent,
  color = "bg-brand",
}: {
  percent: number;
  /** 찬 부분의 배경색 */
  color?: string;
}) {
  return (
    <div
      aria-hidden
      className="h-3 w-full overflow-hidden rounded-full bg-track shadow-inset"
    >
      <div
        className={`h-full rounded-full transition-[width] duration-300 motion-reduce:transition-none ${color}`}
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}
