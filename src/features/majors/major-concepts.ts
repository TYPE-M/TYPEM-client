type Concept = { name: string; description: string };

/** 전공마다 처음에 알아두면 좋은 개념. 서버에 없는 문구라서 로드맵을 바탕으로 적었다. */
export const MAJOR_CONCEPTS: Record<string, Concept[]> = {
  frontend: [
    {
      name: "컴포넌트",
      description: "버튼이나 카드처럼 다시 쓸 수 있게 나눈 화면 조각이에요.",
    },
    {
      name: "상태(state)",
      description: "값이 바뀌면 화면도 따라 바뀌게 하는 데이터예요.",
    },
    {
      name: "반응형 화면",
      description: "휴대폰과 컴퓨터 크기에 맞춰 배치가 달라지는 화면이에요.",
    },
    {
      name: "API 호출",
      description: "서버에 데이터를 부탁해서 받아 오는 방법이에요.",
    },
  ],
  backend: [
    {
      name: "REST API",
      description: "화면과 서버가 데이터를 주고받는 약속이에요.",
    },
    {
      name: "데이터베이스",
      description: "회원이나 게시글 같은 데이터를 저장해 두는 곳이에요.",
    },
    {
      name: "객체지향",
      description: "역할이 있는 객체로 나눠서 프로그램을 짜는 방법이에요.",
    },
    {
      name: "인증",
      description: "로그인한 사람이 누구인지 확인하는 과정이에요.",
    },
  ],
  devops: [
    {
      name: "컨테이너",
      description: "프로그램을 실행 환경까지 한 상자에 담는 기술이에요.",
    },
    {
      name: "CI/CD",
      description: "코드를 올리면 검사와 배포가 자동으로 되는 흐름이에요.",
    },
    {
      name: "웹 서버",
      description: "사용자의 요청을 받아 알맞은 페이지를 보내 주는 서버예요.",
    },
    {
      name: "모니터링",
      description: "서버가 괜찮은지 숫자와 그래프로 지켜보는 일이에요.",
    },
  ],
  ios: [
    {
      name: "SwiftUI",
      description: "Swift 코드로 화면을 만드는 Apple의 도구예요.",
    },
    {
      name: "옵셔널",
      description: "값이 없을 수도 있다는 것을 안전하게 다루는 방법이에요.",
    },
    {
      name: "상태와 바인딩",
      description: "값과 화면을 이어서 함께 바뀌게 하는 방법이에요.",
    },
    {
      name: "비동기 처리",
      description: "데이터를 기다리는 동안에도 앱이 멈추지 않게 해요.",
    },
  ],
  uiux: [
    {
      name: "UI와 UX",
      description: "UI는 눈에 보이는 화면, UX는 쓰면서 느끼는 경험이에요.",
    },
    {
      name: "와이어프레임",
      description: "색과 꾸밈 없이 화면의 뼈대만 그린 그림이에요.",
    },
    {
      name: "디자인 시스템",
      description: "색, 글꼴, 버튼의 규칙을 한곳에 모은 것이에요.",
    },
    {
      name: "사용성 테스트",
      description: "사람들이 직접 써 보게 하고 불편한 점을 찾는 일이에요.",
    },
  ],
  game: [
    {
      name: "게임 루프",
      description: "입력을 받고 화면을 새로 그리는 일을 계속 반복해요.",
    },
    {
      name: "충돌 처리",
      description: "물체끼리 부딪혔을 때 무슨 일이 생길지 정해요.",
    },
    {
      name: "프리팹",
      description: "적이나 아이템을 틀로 만들어 여러 번 꺼내 쓰는 기능이에요.",
    },
    {
      name: "게임 기획",
      description: "규칙과 난이도를 정해서 재미를 설계하는 일이에요.",
    },
  ],
  flutter: [
    {
      name: "위젯",
      description: "글자, 버튼, 배치까지 화면을 이루는 모든 조각이에요.",
    },
    {
      name: "상태 관리",
      description: "여러 화면이 같은 데이터를 함께 쓰게 하는 방법이에요.",
    },
    {
      name: "크로스 플랫폼",
      description: "코드 하나로 안드로이드와 iOS 앱을 함께 만들어요.",
    },
    {
      name: "비동기 처리",
      description: "데이터를 기다리는 동안에도 앱이 멈추지 않게 해요.",
    },
  ],
  ai: [
    {
      name: "학습 데이터",
      description: "모델이 규칙을 배우도록 보여주는 많은 예시예요.",
    },
    {
      name: "머신러닝",
      description: "규칙을 직접 쓰지 않고 데이터에서 찾게 하는 방법이에요.",
    },
    {
      name: "신경망",
      description: "여러 층으로 계산을 이어서 복잡한 특징을 배우는 구조예요.",
    },
    {
      name: "과적합",
      description: "연습 문제만 외워서 새 문제를 틀리는 상태예요.",
    },
  ],
  iot: [
    {
      name: "센서와 액추에이터",
      description: "센서는 주변을 읽고, 액추에이터는 실제로 움직여요.",
    },
    {
      name: "마이크로컨트롤러",
      description: "아두이노처럼 기기를 조종하는 작은 컴퓨터예요.",
    },
    {
      name: "아날로그와 디지털",
      description: "밝기처럼 이어지는 값과 켜짐, 꺼짐 두 값의 차이예요.",
    },
    {
      name: "MQTT",
      description: "작은 기기끼리 가볍게 메시지를 주고받는 약속이에요.",
    },
  ],
  security: [
    {
      name: "취약점",
      description: "공격에 이용될 수 있는 프로그램의 약한 부분이에요.",
    },
    {
      name: "웹 해킹",
      description: "XSS나 SQL 인젝션 같은 웹의 약점을 찾고 막아요.",
    },
    {
      name: "리버싱",
      description: "완성된 프로그램을 거꾸로 뜯어 동작을 알아내요.",
    },
    {
      name: "암호학",
      description: "남이 읽지 못하게 정보를 바꾸고 지키는 방법이에요.",
    },
  ],
  "mobile-app": [
    {
      name: "Jetpack Compose",
      description: "Kotlin 코드로 안드로이드 화면을 만드는 도구예요.",
    },
    {
      name: "널 안전성",
      description: "값이 없어서 앱이 꺼지는 일을 미리 막는 방법이에요.",
    },
    {
      name: "ViewModel",
      description: "화면이 돌아가도 데이터가 사라지지 않게 맡아 두는 곳이에요.",
    },
    {
      name: "로컬 저장소",
      description: "인터넷이 없어도 쓰도록 휴대폰 안에 데이터를 저장해요.",
    },
  ],
  robotics: [
    {
      name: "PWM 제어",
      description: "신호를 빠르게 켜고 꺼서 모터의 세기를 조절해요.",
    },
    {
      name: "센서 값 다듬기",
      description: "흔들리는 센서 값을 정리해서 로봇이 헷갈리지 않게 해요.",
    },
    {
      name: "ROS의 노드와 토픽",
      description: "로봇의 기능을 나누고 서로 메시지를 주고받게 해요.",
    },
    {
      name: "시뮬레이션",
      description: "실제 로봇을 움직이기 전에 가상 공간에서 시험해요.",
    },
  ],
  network: [
    {
      name: "IP 주소와 서브넷",
      description: "컴퓨터의 주소와, 주소를 묶어 나눈 구역이에요.",
    },
    {
      name: "OSI 7계층",
      description: "통신 과정을 일곱 단계로 나눠 설명한 모델이에요.",
    },
    {
      name: "라우팅",
      description: "데이터가 목적지까지 갈 길을 정하는 일이에요.",
    },
    {
      name: "VLAN",
      description: "장비 하나로 네트워크를 여러 개로 나누는 기술이에요.",
    },
  ],
  cloud: [
    {
      name: "가상 서버",
      description: "인터넷으로 빌려 쓰는 컴퓨터예요. AWS에서는 EC2라고 해요.",
    },
    {
      name: "VPC",
      description: "클라우드 안에 따로 만드는 나만의 네트워크예요.",
    },
    {
      name: "로드 밸런싱",
      description: "몰려오는 요청을 여러 서버에 나눠 보내는 일이에요.",
    },
    {
      name: "오토 스케일링",
      description: "사용자 수에 맞춰 서버 수를 자동으로 늘리고 줄여요.",
    },
  ],
};
