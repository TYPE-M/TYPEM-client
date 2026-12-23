/** 결과 화면의 큰 제목. 좁은 화면에서 괄호 안의 영어 이름이 줄표에서 끊기지 않게 한다. */
export function ResultTitle({ children }: { children: string }) {
  const [name, ...english] = children.split(/(?=\()/);
  return (
    <h1 className="text-heading-2 sm:text-heading-1">
      {name}
      <span className="whitespace-nowrap">{english.join("")}</span>
    </h1>
  );
}
