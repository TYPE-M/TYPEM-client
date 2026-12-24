type Named = { majorId: string; name: string };

/** 메뉴, 태그처럼 좁은 곳에서 서버의 한글 이름 대신 보여주는 이름 */
const SHORT_NAMES: Record<string, string> = {
  frontend: "Frontend",
  backend: "Backend",
  flutter: "Flutter",
};

/** 제목처럼 넓은 곳에서 영어 이름을 함께 보여주는 전공 */
const FULL_NAMES: Record<string, string> = {
  frontend: "프론트엔드 (Front-end)",
  backend: "백엔드 (Back-end)",
};

export function withShortName<T extends Named>(major: T): T {
  return { ...major, name: SHORT_NAMES[major.majorId] ?? major.name };
}

export function getFullName({ majorId, name }: Named): string {
  return FULL_NAMES[majorId] ?? SHORT_NAMES[majorId] ?? name;
}
