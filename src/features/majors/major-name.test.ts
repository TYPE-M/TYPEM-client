import { expect, it } from "vitest";
import { getFullName, withShortName } from "./major-name";

it("좁은 곳에서는 정해 둔 전공만 영어 이름으로 바꾼다", () => {
  const backend = { majorId: "backend", name: "백엔드", track: "GENERAL" };
  expect(withShortName(backend)).toEqual({ ...backend, name: "Backend" });
  expect(withShortName({ majorId: "ai", name: "AI" }).name).toBe("AI");
});

it("넓은 곳에서는 한글과 영어 이름을 함께 보여준다", () => {
  expect(getFullName({ majorId: "frontend", name: "Frontend" })).toBe(
    "프론트엔드 (Front-end)",
  );
});

it("함께 적을 이름이 없으면 짧은 이름, 그것도 없으면 서버의 이름을 쓴다", () => {
  expect(getFullName({ majorId: "flutter", name: "플러터" })).toBe("Flutter");
  expect(getFullName({ majorId: "iot", name: "IoT" })).toBe("IoT");
});
