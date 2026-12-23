const AWS_NOTICE =
  "AWS는 설정을 잘못하면 요금이 나올 수 있어요. 예산 알림을 먼저 만들고, 실습이 끝나면 만든 리소스를 지우세요.";

/** 시작하기 전에 알아야 하는 것. 서버에 없는 문구라서 Notion 로드맵 문서의 문구를 옮겼다. */
export const MAJOR_NOTICES: Record<string, string> = {
  devops: AWS_NOTICE,
  ios: "iOS 개발에는 Mac이 필요해요. 없으면 학교 실습실 Mac을 쓸 수 있는지 먼저 확인하세요.",
  security:
    "배운 기술은 연습용 문제나 내 환경에서만 쓰세요. 허락 없이 다른 사람의 시스템을 공격하면 불법이에요.",
  cloud: AWS_NOTICE,
};
