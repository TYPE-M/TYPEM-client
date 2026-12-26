import "server-only";
import { join } from "node:path";
import { CHARACTERS } from "@/features/majors/major-character";
import { getFullName } from "@/features/majors/major-name";
import { createPreviewImage } from "@/lib/preview-image";
import { readSvgDataUrl } from "@/lib/svg-data-url";

/** ImageResponse는 color-mix를 모르므로 캐릭터의 배경색을 흰색에 직접 섞는다. */
function tint(hex: string, percent: number) {
  const channels = [1, 3, 5].map((start) => {
    const value = parseInt(hex.slice(start, start + 2), 16);
    return Math.round(255 - ((255 - value) * percent) / 100);
  });
  return `rgb(${channels.join(", ")})`;
}

/** 공유 화면의 첫 카드처럼 왼쪽에 전공 이름, 오른쪽에 언덕 위의 캐릭터를 둔 미리보기 이미지 */
export async function createCharacterPreview(major: {
  majorId: string;
  name: string;
}) {
  const character = CHARACTERS[major.majorId];
  const image =
    character &&
    (await readSvgDataUrl(
      join(process.cwd(), "public/characters", `${major.majorId}.svg`),
    ));
  const color = character?.background ?? "#d5e4fb";

  return createPreviewImage(
    <div
      style={{
        flex: 1,
        display: "flex",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        background: tint(color, 25),
      }}
    >
      <div
        style={{
          position: "absolute",
          left: -100,
          top: 400,
          width: 2000,
          height: 1200,
          borderRadius: "50%",
          background: tint(color, 45),
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 100,
          top: 490,
          width: 1600,
          height: 1200,
          borderRadius: "50%",
          background: tint(color, 80),
        }}
      />
      <div
        style={{
          width: 640,
          display: "flex",
          flexDirection: "column",
          paddingLeft: 80,
        }}
      >
        <div style={{ fontSize: 38, color: "#4a566b" }}>친구의 추천 전공은</div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: 12,
            fontSize: 92,
            lineHeight: 1.15,
            fontWeight: 900,
            color: "#111827",
          }}
        >
          {/* 괄호 안의 영어 이름은 중간에서 끊기지 않게 다음 줄에 둔다. */}
          {getFullName(major)
            .split(/ (?=\()/)
            .map((line) => (
              <div key={line}>{line}</div>
            ))}
        </div>
        {character && (
          <div style={{ marginTop: 16, fontSize: 34, color: "#003b7a" }}>
            {character.nickname}
          </div>
        )}
        <div style={{ marginTop: 48, fontSize: 28, color: "#4a566b" }}>
          TYPE:M에서 나에게 맞는 전공도 찾아보세요
        </div>
      </div>
      {image && (
        <div style={{ display: "flex" }}>
          <div
            style={{
              position: "absolute",
              left: 161,
              top: 521,
              width: 218,
              height: 28,
              borderRadius: "50%",
              background: "rgba(17, 24, 39, 0.1)",
            }}
          />
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse는 img만 그린다. */}
          <img src={image} alt="" width={540} height={568} />
        </div>
      )}
    </div>,
  );
}
