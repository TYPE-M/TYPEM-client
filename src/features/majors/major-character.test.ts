import { existsSync } from "node:fs";
import { expect, it } from "vitest";
import { CHARACTERS } from "./major-character";
import { MAJOR_MAKES } from "./major-makes";

it("모든 전공에 캐릭터가 있다", () => {
  expect(Object.keys(CHARACTERS).sort()).toEqual(
    Object.keys(MAJOR_MAKES).sort(),
  );
});

it.each(Object.keys(CHARACTERS))("%s 캐릭터의 그림 파일이 있다", (id) => {
  expect(existsSync(`public/characters/${id}.svg`)).toBe(true);
});
