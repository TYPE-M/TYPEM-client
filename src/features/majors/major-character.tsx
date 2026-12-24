import Image from "next/image";

type CharacterTheme = {
  /** 피그마 캐릭터의 배경색 */
  background: string;
  /** 결과 화면에서 전공 이름과 함께 보여주는 별명 */
  nickname: string;
};

/** public/characters에 그림이 있는 전공 */
export const CHARACTERS: Record<string, CharacterTheme> = {
  frontend: {
    background: "#fbebb5",
    nickname: "화면에 생기를 더하는 연출가",
  },
  backend: {
    background: "#fbd9bd",
    nickname: "든든하게 뒤를 받치는 설계자",
  },
  ios: {
    background: "#fbd0c8",
    nickname: "작은 것까지 다듬는 장인",
  },
  flutter: {
    background: "#c6e6fa",
    nickname: "어디로든 날아가는 여행자",
  },
  uiux: {
    background: "#e7d8fb",
    nickname: "사람의 마음을 읽는 관찰자",
  },
  ai: {
    background: "#cdebdd",
    nickname: "데이터에서 답을 찾는 탐구자",
  },
  iot: {
    background: "#d3efc4",
    nickname: "잠든 사물을 깨우는 발명가",
  },
  devops: {
    background: "#f1e9fd",
    nickname: "멈추지 않는 흐름을 만드는 조율가",
  },
  game: {
    background: "#f6d1e8",
    nickname: "새로운 세계를 여는 모험가",
  },
  security: {
    background: "#d9dce8",
    nickname: "빈틈을 놓치지 않는 파수꾼",
  },
  network: {
    background: "#cbedee",
    nickname: "모두를 이어 주는 연결자",
  },
  robotics: {
    background: "#e6e1d6",
    nickname: "기계에 움직임을 불어넣는 조종사",
  },
  cloud: {
    background: "#d5e4fb",
    nickname: "구름 위에 집을 짓는 건축가",
  },
  "mobile-app": {
    background: "#d8f2b8",
    nickname: "손안에 세상을 담는 제작자",
  },
};

/** 흰 카드들 사이에서 튀지 않게 캐릭터의 배경색을 흰색에 섞어 옅게 쓴다. */
function tint(majorId: string, percent: number) {
  const color =
    CHARACTERS[majorId]?.background ?? "var(--background-color-brand)";
  return `color-mix(in oklab, ${color} ${percent}%, var(--background-color-surface))`;
}

/** CharacterScene을 담는 카드의 배경 */
export function getSceneBackground(majorId: string) {
  return tint(majorId, 25);
}

/** 언덕은 화면보다 넓은 타원이라 어느 폭에서나 완만하게 보인다. */
const HILL = "absolute left-1/2 -z-10 -translate-x-1/2 rounded-[50%]";

/**
 * 언덕 위에 선 전공 캐릭터. 언덕이 바깥으로 넘치므로 isolate overflow-hidden인 카드 안에 둔다.
 * 움직임은 SVG 파일 안에 있고, 동작 줄이기를 켠 기기에서는 멈춰 있다.
 */
export function CharacterScene({
  major: { majorId, name },
}: {
  major: { majorId: string; name: string };
}) {
  return (
    <div className="relative shrink-0">
      <div
        aria-hidden
        style={{ background: tint(majorId, 45) }}
        className={`${HILL} top-[62%] h-300 w-500`}
      />
      <div
        aria-hidden
        style={{ background: tint(majorId, 80) }}
        className={`${HILL} top-[78%] h-300 w-400`}
      />
      {CHARACTERS[majorId] && (
        <>
          <div
            aria-hidden
            className="absolute top-[91.5%] left-1/2 -z-10 h-[5%] w-2/5 -translate-x-1/2 rounded-[50%] bg-inverse/10"
          />
          <Image
            src={`/characters/${majorId}.svg`}
            alt={`${name} 캐릭터`}
            width={760}
            height={800}
            loading="eager"
            className="h-auto w-80"
          />
        </>
      )}
    </div>
  );
}
