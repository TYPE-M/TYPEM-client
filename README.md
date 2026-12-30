# TYPE:M client

질문에 답하면 맞는 전공을 추천하고, 그 전공의 학습 로드맵까지 보여주는 서비스의 웹 프론트엔드입니다. <https://typem.https.gsmsv.site>에서 쓸 수 있습니다.

## 기술 스택

![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-5-6E9F18?style=flat-square&logo=vitest&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-24-5FA04E?style=flat-square&logo=nodedotjs&logoColor=white)

## 시작하기

Node.js 24.15 이상이 필요합니다.

```bash
npm install
cp .env.example .env.local
npm run dev
```

<http://localhost:3000>에서 확인합니다. 전공과 로드맵 데이터를 불러오려면 [TYPEM-server](https://github.com/TYPE-M/TYPEM-server)도 실행해야 합니다.

| 명령어              | 하는 일        |
| ------------------- | -------------- |
| `npm run build`     | 배포용 빌드    |
| `npm run lint`      | ESLint 검사    |
| `npm run typecheck` | 타입 검사      |
| `npm test`          | 테스트         |
| `npm run format`    | 코드 포맷 정리 |

### 환경 변수

| 이름           | 하는 일                                                                                            |
| -------------- | -------------------------------------------------------------------------------------------------- |
| `API_BASE_URL` | TYPEM-server 주소. 끝에 `/`를 붙이지 않습니다.                                                     |
| `SITE_URL`     | 배포한 주소. 링크 미리보기 이미지의 주소를 만들 때 쓰며, 없으면 미리보기 이미지가 나오지 않습니다. |

### DataGSM 로그인

로그인하려면 돌아올 주소 `http://localhost:3000/auth/callback`을 DataGSM에 등록하고, TYPEM-server의 `DATAGSM_REDIRECT_URI`에도 같은 주소를 넣어야 합니다. 배포한 주소는 `https://배포한-주소/auth/callback`입니다.

## 배포

`develop`에 머지하면 GitHub Actions(`.github/workflows/deploy.yml`)가 학교 서버에 자동으로 배포합니다.

1. PR과 같은 검사를 다시 돌립니다.
2. Docker 이미지를 만들어 GHCR에 올립니다.
3. 학교 서버에서 새 이미지를 켭니다. 정상으로 켜지지 않으면 직전 이미지로 되돌립니다.

- `.md` 파일만 바뀌면 배포하지 않습니다.
- 다시 배포하려면 Actions 탭의 Deploy에서 Run workflow를 누르고 `develop`을 고릅니다.
- 학교 서버의 설정은 `docker-compose.prod.yml`에 있습니다.

## 폴더 구조

```
src
├── app            페이지와 레이아웃
├── components
│   ├── shell      창, 사이드바처럼 모든 화면이 쓰는 틀
│   └── ui         버튼, 창, 탭 같은 공통 컴포넌트
├── features
│   ├── home       메인 화면
│   ├── assessment 전공 매칭 검사
│   ├── results    검사 결과와 마이페이지
│   ├── majors     전공 도감과 비교
│   ├── roadmap    학습 로드맵
│   └── auth       로그인과 로그아웃
├── lib
│   ├── api        TYPEM-server 호출 (서버 전용)
│   └── auth       로그인 토큰
└── proxy.ts       화면을 그리기 전에 로그인 토큰 갱신
```

## Git 규칙

- 브랜치: `main`(출시), `develop`(개발), `feature/내용`, `fix/내용`, `refactor/내용`, `chore/내용`, `release/버전`, `hotfix/내용`
- `develop`에서 분기하고 `develop`으로 PR을 보냅니다. `hotfix`만 `main`에서 분기합니다.
- 커밋: `type :: 작업내용 #이슈번호` (예: `fix :: 로그인 API 연결 오류 수정 #1`)
- PR 제목: `[type/#이슈번호] 작업 내용`, 이슈 제목: `[type] 작업 내용`
- PR을 올리면 포맷, ESLint, 타입, 테스트, 빌드를 자동으로 검사합니다.
- 타입: `feat`, `fix`, `design`, `style`, `refactor`, `docs`, `revert`, `test`, `chore`
