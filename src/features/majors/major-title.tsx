/** 좁은 화면에서 괄호 안의 영어 이름이 줄표에서 끊기지 않게 한다. */
export function UnbrokenName({ children }: { children: string }) {
  const [name, ...english] = children.split(/(?=\()/);
  return (
    <>
      {name}
      <span className="whitespace-nowrap">{english.join("")}</span>
    </>
  );
}

/** 전공 이름을 보여주는 큰 제목 */
export function MajorTitle({ children }: { children: string }) {
  return (
    <h1 className="text-heading-2 sm:text-heading-1">
      <UnbrokenName>{children}</UnbrokenName>
    </h1>
  );
}
