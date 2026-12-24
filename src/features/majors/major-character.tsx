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
