# Dorbi Frontend

> 구독나침반 Dorbi의 프론트엔드 레포지토리

## 프로젝트 소개


(작성 예정)

## 팀

| 역할 | 이름 |
|---|---|
| 프론트엔드 (메인) | 천진하 |
| 프론트엔드 (보조) | 루나, 리아 |
| 백엔드 | 빈구, 맥스, 아구몬 |
| 기획·UI/UX | PM, 영지 |

## 기술 스택

| 구분 | 사용 기술 |
|---|---|
| 환경 | Node.js 22 LTS 이상, pnpm |
| 프레임워크 | React + Vite |
| 언어 | TypeScript |
| 라우팅 | TanStack Router |
| 스타일 | Tailwind CSS |
| 전역 상태 | Zustand |
| 서버 데이터 | TanStack Query |
| API 요청 | ky |
| 코드 규칙 | ESLint + Prettier |
| 배포 | Vercel |

## 시작하기

Node.js 22.12 이상과 pnpm이 필요합니다.

```bash
git clone https://github.com/dorbi-umc/Dorbi-Frontend.git
cd Dorbi-Frontend
pnpm install
pnpm dev
```

- 개발 서버 주소: `http://localhost:5173`
- 환경 변수는 `.env.local`에 작성하며 커밋하지 않습니다. 필요한 변수 이름은 `.env.example`로 공유합니다.
- 브라우저에 공개되는 `VITE_` 변수에는 비밀 값을 넣지 않습니다.

## 폴더 구조 (예정)

```
src
├─ api         API 요청 함수
├─ components  재사용 컴포넌트
├─ config      설정 값
├─ pages       화면 단위 컴포넌트
├─ store       Zustand 전역 상태
└─ utils       공통 유틸 함수
```

## 협업 규칙

- 브랜치: `main`(최종) ← `develop`(통합) ← `feature/#이슈번호-작업명`
- 커밋: `[타입]#이슈번호 내용` (예: `[Feat]#12 로그인 화면 구현`)
- `main`, `develop`에는 직접 push하지 않고 PR로 합칩니다. PR은 `develop`을 대상으로 올립니다.
- 자세한 컨벤션: (Notion 링크 추가 예정)