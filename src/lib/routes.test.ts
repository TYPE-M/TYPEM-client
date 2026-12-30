import { expect, it } from "vitest";
import { LOGIN_PARAM, ROADMAP_PARAM, ROUTES } from "./routes";

function readParam(path: string, name: string) {
  return new URL(path, "http://typem.test").searchParams.get(name);
}

it("로그인하고 돌아올 전공을 주소에 그대로 담는다", () => {
  const path = ROUTES.loginToRoadmap("mobile&app");
  expect(readParam(path, ROADMAP_PARAM)).toBe("mobile&app");
});

it("로그인하지 못한 이유를 메인 화면에 넘긴다", () => {
  const path = ROUTES.loginFailed("cancelled");
  expect(readParam(path, LOGIN_PARAM)).toBe("cancelled");
});

it("전공 id로 로드맵 밖의 주소를 만들 수 없다", () => {
  expect(ROUTES.roadmap("../../evil")).toBe("/majors/..%2F..%2Fevil/roadmap");
});
