import type { MajorQuestion, Track, TrackQuestion } from "./types";

/** 1단계: 일반 전공과 기능반 중 어느 쪽이 맞는지 보는 문항 */
export const TRACK_QUESTIONS: readonly TrackQuestion[] = [
  {
    id: "general-1",
    track: "GENERAL",
    text: "기능이 조금 완벽하지 않더라도, 일단 결과물이 눈에 빠르게 보이는 게 좋다.",
  },
  {
    id: "skill-1",
    track: "SKILL",
    text: "코드가 왜 실행되는지 원리를 모르면 답답하다. 이론부터 제대로 이해하고 넘어가야 한다.",
  },
  {
    id: "general-2",
    track: "GENERAL",
    text: "혼자 구글링하며 만드는 것보다, 친구들과 역할 분담해서 하나의 큰 프로젝트를 합칠 때가 재밌다.",
  },
  {
    id: "skill-2",
    track: "SKILL",
    text: "시간 제한이 있거나 랭킹이 매겨지는 코딩 챌린지 같은 승부욕 자극하는 상황을 즐긴다.",
  },
  {
    id: "general-3",
    track: "GENERAL",
    text: "새로운 툴이나 단축키, 신기술이 나왔다고 하면 일단 내 컴퓨터에 다 깔아서 써보는 편이다.",
  },
  {
    id: "skill-3",
    track: "SKILL",
    text: "이것저것 얕게 아는 것보다, 기왕 시작한 거 하나만큼은 전교에서 제일 잘하고 싶다.",
  },
  {
    id: "general-4",
    track: "GENERAL",
    text: "내가 만든 결과물을 친구들이 직접 써보고 피드백을 남겨줄 때 가장 짜릿하다.",
  },
  {
    id: "skill-4",
    track: "SKILL",
    text: "자유로운 칭찬보다는 대회 상장, 자격증, 점수처럼 내 실력이 숫자로 증명될 때 더 불타오른다.",
  },
  {
    id: "general-5",
    track: "GENERAL",
    text: "누가 가이드라인을 정해주는 것보다, 내가 만들고 싶은 주제를 내 맘대로 기획하는 게 편하다.",
  },
  {
    id: "skill-5",
    track: "SKILL",
    text: "매일 정해진 시간표와 훈련 루틴이 빡빡하게 짜여있어야 오히려 딴짓 안 하고 집중이 잘 된다.",
  },
  {
    id: "general-6",
    track: "GENERAL",
    text: "개발 실력도 중요하지만, 내 생각을 남들에게 말로 잘 설명하고 조율하는 것도 자신 있다.",
  },
  {
    id: "skill-6",
    track: "SKILL",
    text: "코드 에러가 안 풀리면 밥 먹을 때나 씻을 때도 계속 머릿속에 맴돌아서 끝까지 붙잡고 있는다.",
  },
];

/** 2단계: 트랙 안에서 맞는 전공을 찾는 문항. 전공마다 문항 수가 다르다. */
export const MAJOR_QUESTIONS: Readonly<
  Record<Track, readonly MajorQuestion[]>
> = {
  GENERAL: [
    {
      id: "frontend-1",
      majorId: "frontend",
      text: "인터넷 사이트를 볼 때, 버튼의 움직임이나 화면 전환 효과 같은 '시각적 디테일'에 눈길이 간다.",
    },
    {
      id: "backend-1",
      majorId: "backend",
      text: "눈에 보이는 화면보다는, 회원가입이나 로그인 시 데이터가 처리되는 '보이지 않는 규칙'이 궁금하다.",
    },
    {
      id: "devops-1",
      majorId: "devops",
      text: "컴퓨터에 프로그램 설치할 때 환경 변수를 설정하거나 폴더 구조를 깔끔하게 정리하는 걸 좋아한다.",
    },
    {
      id: "ios-1",
      majorId: "ios",
      text: "평소 맥북이나 아이폰, 아이패드 특유의 부드러운 터치감과 UX를 유독 선호한다.",
    },
    {
      id: "uiux-1",
      majorId: "uiux",
      text: "아무리 기능이 좋아도 UI가 투박하거나 쓰기 불편하면 '내가 바꾸고 싶다'는 생각이 먼저 든다.",
    },
    {
      id: "game-1",
      majorId: "game",
      text: "게임을 할 때 플레이하는 것보다 캐릭터의 공격 속도나 데미지 공식 같은 게임 속 시스템(룰)에 관심이 많다.",
    },
    {
      id: "flutter-1",
      majorId: "flutter",
      text: "하나의 코드로 아이폰과 갤럭시 양쪽에서 모두 똑같이 굴러가게 만드는 효율적인 방식이 마음에 든다.",
    },
    {
      id: "ai-1",
      majorId: "ai",
      text: "유튜브나 인스타그램 돋보기에 내 취향의 글만 귀신같이 뜨는 알고리즘의 원리가 궁금하다.",
    },
    {
      id: "iot-1",
      majorId: "iot",
      text: "스마트 기기나 홈 IoT 제품처럼 기계와 인터넷을 연결해서 원격 제어하는 스마트 홈 기술이 재밌어 보인다.",
    },
    {
      id: "frontend-2",
      majorId: "frontend",
      text: "인터넷 창을 늘리거나 줄였을 때 글자가 깨지거나 줄바꿈이 어색하면 왠지 고쳐주고 싶다.",
    },
    {
      id: "backend-2",
      majorId: "backend",
      text: "엑셀이나 텍스트로 된 엄청나게 많은 데이터 중에서 필요한 조건만 쏙쏙 골라내서 정리하는 게 편하다.",
    },
    {
      id: "devops-2",
      majorId: "devops",
      text: "프로그램을 매번 수동으로 실행하고 테스트하는 과정이 귀찮아서 자동으로 돌아가게 세팅하고 싶다.",
    },
    {
      id: "ios-2",
      majorId: "ios",
      text: "애플 특유의 미니멀한 디자인 감성과 전용 앱 생태계에 유독 관심이 많다.",
    },
    {
      id: "uiux-2",
      majorId: "uiux",
      text: "학교 과제로 PPT를 만들 때 폰트, 정렬, 색상 조합 등 레이아웃에 신경을 많이 쓰는 편이다.",
    },
    {
      id: "game-2",
      majorId: "game",
      text: "내가 구상한 가상 세계관 속에서 몬스터와 캐릭터들이 내 맘대로 움직이는 세상을 구현해보고 싶다.",
    },
    {
      id: "flutter-2",
      majorId: "flutter",
      text: "똑같은 기능을 플랫폼별로 두 번씩 따로 개발하는 건 시간 낭비라고 생각한다.",
    },
    {
      id: "ai-2",
      majorId: "ai",
      text: "컴퓨터에게 무수한 정답 데이터를 주고 학습시켜서, 컴퓨터가 스스로 예측을 내놓는 과정이 흥미롭다.",
    },
    {
      id: "iot-2",
      majorId: "iot",
      text: "코딩 모니터만 보고 있는 것보다는 센서, 모듈 같은 실제 전기 부품들을 직접 손으로 만지는 게 덜 지루하다.",
    },
    {
      id: "frontend-3",
      majorId: "frontend",
      text: "하루가 다르게 바뀌는 트렌디한 인터넷 유행이나 새로운 웹 기술 소식을 찾아보는 게 흥미롭다.",
    },
    {
      id: "backend-3",
      majorId: "backend",
      text: "수많은 사람이 동시에 접속해도 서버가 터지지 않게 튼튼한 방어벽과 뼈대를 설계하고 싶다.",
    },
  ],
  SKILL: [
    {
      id: "security-1",
      majorId: "security",
      text: "시스템의 허점을 찾아서 뚫으려는 사람과, 그걸 막으려는 사람 간의 두뇌 싸움에 매력을 느낀다.",
    },
    {
      id: "mobile-app-1",
      majorId: "mobile-app",
      text: "스마트폰을 쓸 때 배터리나 메모리가 낭비되지 않도록 백그라운드 앱을 칼같이 정리하고 관리한다.",
    },
    {
      id: "robotics-1",
      majorId: "robotics",
      text: "코딩한 결과가 화면에 글자로만 뜨는 것보다, 현실의 로봇이나 기계 장치가 직접 움직여야 실감이 난다.",
    },
    {
      id: "network-1",
      majorId: "network",
      text: "우리가 매일 쓰는 와이파이나 인터넷 선을 타고 데이터가 목적지까지 찾아가는 흐름이 궁금하다.",
    },
    {
      id: "cloud-1",
      majorId: "cloud",
      text: "내 컴퓨터 한 대를 쓰는 걸 넘어서, 거대한 가상 컴퓨터 수십 대를 원격으로 제어하는 큰 규모의 일에 끌린다.",
    },
    {
      id: "security-2",
      majorId: "security",
      text: "추리 소설처럼 숨겨진 컴퓨터 안의 기록들을 추적하거나 꽁꽁 잠긴 비밀번호를 푸는 과정이 흥미롭다.",
    },
    {
      id: "robotics-2",
      majorId: "robotics",
      text: "내가 직접 실시간으로 조종하지 않아도, 센서가 알아서 주변을 판단하고 자율적으로 움직이는 기계가 신기하다.",
    },
    {
      id: "network-2",
      majorId: "network",
      text: "복잡하게 꼬인 수많은 랜선과 대형 인터넷 장비들을 내 손으로 직접 연결하고 세팅해보고 싶다.",
    },
    {
      id: "cloud-2",
      majorId: "cloud",
      text: "학교 서버나 회사 시스템이 어떤 정전이나 사고 상황에서도 24시간 절대 꺼지지 않게 백업망을 짜고 싶다.",
    },
    {
      id: "mobile-app-2",
      majorId: "mobile-app",
      text: "0.1초의 아주 작은 렉이나 미세한 오차도 허용하지 않는 완벽하게 타이트한 프로그램을 만들고 싶다.",
    },
    {
      id: "security-3",
      majorId: "security",
      text: "마우스 클릭으로 일하는 것보다, 검은 화면에 타자가 보이지 않을 정도로 명령어를 쳐서 컴퓨터를 다루는 게 멋지다.",
    },
    {
      id: "robotics-3",
      majorId: "robotics",
      text: "컴퓨터 성능이 나빠도 버벅이지 않도록 메모리를 아주 아끼고 쪼개서 쓰는 효율적인 코딩을 배우고 싶다.",
    },
    {
      id: "network-3",
      majorId: "network",
      text: "갑자기 인터넷이 끊겼을 때, 공유기나 선 문제를 시작으로 어디가 고장 났는지 차근차근 찾아 고치는 걸 잘한다.",
    },
    {
      id: "cloud-3",
      majorId: "cloud",
      text: "실제 컴퓨터 여러 대를 살 필요 없이, 가상으로 여러 대의 컴퓨터 환경을 띄워서 관리하는 기술이 궁금하다.",
    },
    {
      id: "security-4",
      majorId: "security",
      text: "시스템의 약점을 미리 분석해서 해킹당하기 전에 튼튼하게 구멍을 메우는 예방 작업에 관심이 많다.",
    },
    {
      id: "mobile-app-3",
      majorId: "mobile-app",
      text: "블루투스나 무선 네트워크가 끊김 없이 부드럽게 연결되는 모바일 최적화 기술에 관심이 많다.",
    },
    {
      id: "robotics-4",
      majorId: "robotics",
      text: "회로도를 보고 납땜하는 하드웨어 지식과, 그걸 움직이는 소프트웨어 지식을 모두 갖춘 만능이 되고 싶다.",
    },
    {
      id: "network-4",
      majorId: "network",
      text: "우리 팀원들만 접속할 수 있는 안전하고 비밀스러운 단독 인터넷 망을 처음부터 끝까지 구축해보고 싶다.",
    },
    {
      id: "cloud-4",
      majorId: "cloud",
      text: "윈도우나 리눅스 같은 컴퓨터 운영체제(OS)의 가장 깊숙한 핵심 시스템이 어떻게 돌아가는지 궁금하다.",
    },
    {
      id: "security-5",
      majorId: "security",
      text: "아무리 똑똑한 사람이라도 절대 해독할 수 없는 나만의 완벽한 암호나 보안 장치를 만들고 싶다.",
    },
  ],
};
