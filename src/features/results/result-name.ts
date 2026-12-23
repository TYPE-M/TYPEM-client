/** 결과에서만 영어 이름을 함께 보여주는 전공 */
const ENGLISH_NAMES: Record<string, string> = {
  frontend: "Front-End",
  backend: "Back-End",
};

export function getResultName(majorId: string, name: string): string {
  const english = ENGLISH_NAMES[majorId];
  return english ? `${name} (${english})` : name;
}
