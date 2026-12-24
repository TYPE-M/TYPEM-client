/** 전공마다 배우는 내용이 가까운 전공. 서버에 없는 정보라서 핵심 기술과 로드맵을 보고 정했다. */
export const SIMILAR_MAJORS: Record<string, string[]> = {
  /** 화면 설계, 컴포넌트와 상태 */
  frontend: ["uiux", "flutter"],
  /** 서버 운영과 배포 */
  backend: ["devops", "cloud"],
  /** Linux, AWS, 컨테이너 */
  devops: ["cloud", "backend"],
  /** 모바일 앱 화면과 비동기 처리 */
  ios: ["mobile-app", "flutter"],
  /** 화면 설계와 디자인 가이드 */
  uiux: ["frontend", "ios"],
  /** 화면 연출과 기획, 객체지향 */
  game: ["uiux", "backend"],
  /** 모바일 앱 화면과 상태 관리 */
  flutter: ["mobile-app", "ios"],
  /** 센서 데이터와 자율주행, 데이터 다루기 */
  ai: ["robotics", "backend"],
  /** 센서와 제어, 기기 통신 */
  iot: ["robotics", "network"],
  /** Network, Linux */
  security: ["network", "cloud"],
  /** 모바일 앱 화면과 상태 관리 */
  "mobile-app": ["flutter", "ios"],
  /** 센서와 제어, 인식 */
  robotics: ["iot", "ai"],
  /** Network, 장비와 서버 구성 */
  network: ["security", "cloud"],
  /** Linux, AWS, 컨테이너, Network */
  cloud: ["devops", "network"],
};
