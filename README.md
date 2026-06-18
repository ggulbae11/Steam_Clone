# Steam Store Clone

![Vanilla JS](https://img.shields.io/badge/Vanilla%20JS-ES%20Modules-f7df1e?style=flat-square&logo=javascript&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8.0-646cff?style=flat-square&logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Express%205-339933?style=flat-square&logo=node.js&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47a248?style=flat-square&logo=mongodb&logoColor=white)
![OpenAI](https://img.shields.io/badge/OpenAI-GPT--4o--mini-412991?style=flat-square&logo=openai&logoColor=white)

Steam 게임 스토어를 모델로 구현한 풀스택 웹 애플리케이션입니다.  
React 없이 **Vanilla JavaScript ES Modules**만으로 SPA에 준하는 인터랙티브 UI를 구현하고, **Node.js + Express + MongoDB** 백엔드와 **OpenAI API** 기반 AI 게임 추천 기능을 갖추고 있습니다.

---

## 목차

- [주요 기능](#주요-기능)
- [기술 스택](#기술-스택)
- [프로젝트 구조](#프로젝트-구조)
- [시작하기](#시작하기)
- [환경 변수](#환경-변수)
- [페이지 구성](#페이지-구성)
- [API 명세](#api-명세)
- [아키텍처 설계](#아키텍처-설계)

---

## 주요 기능

### 스토어 & 게임 탐색
- **홈 피드** — Featured 슬라이더, 탑셀러, 신작, 특가 섹션으로 구성된 메인 스토어 페이지
- **게임 검색** — 제목·태그·개발사·퍼블리셔 키워드 검색, URL 파라미터(`?q=`, `?tag=`, `?category=`, `?discount=`) 지원
- **다중 필터** — 장르, 가격, 플랫폼, 할인 여부, 위시리스트 전용 필터 동시 적용
- **정렬** — 인기순·최신순·가격순·할인율순·위시리스트 우선 6가지 정렬 옵션
- **게임 상세 페이지** — 히어로 이미지, 상세 설명, 스크린샷, 에디션 정보, 시스템 요구사항, 유사 게임 추천 포함
- **마우스오버 미리보기** — 게임 카드 호버 시 팝업 패널로 빠른 정보 확인

### 사용자 인증 & 계정
- **회원가입 / 로그인** — bcryptjs 비밀번호 해싱, JWT 발급 (30일 유효)
- **프로필** — 보유 게임·위시리스트·팔로우·리뷰 통계 표시
- **계정 설정** — 사용자명, 언어, 지역 변경 및 서버 반영
- **로컬 데이터 초기화** — 장바구니·위시리스트·세션 데이터 리셋

### 장바구니 & 위시리스트
- **장바구니** — 게임 추가·삭제·총액 계산, 로그인 시 MongoDB와 동기화
- **위시리스트** — 토글 방식 추가·제거, 헤더 카운트 실시간 반영
- **구매 흐름** — 장바구니에서 전체 또는 개별 게임 구매 처리

### 리뷰 시스템
- **리뷰 작성·삭제** — 게임당 유저 1개 리뷰 제한 (MongoDB unique index 적용)
- **추천 / 비추천** — thumbs up / down 방식의 평점 시스템
- **리뷰 요약** — 추천 비율·총 리뷰 수 표시
- **서버 동기화** — 게임 상세 페이지 진입 시 최신 리뷰 자동 fetch

### AI 게임 추천
- **자연어 검색** — "힐링되는 싱글 RPG 추천해줘" 같은 자유로운 문장으로 검색
- **GPT-4o-mini 연동** — 50개 게임 카탈로그를 컨텍스트로 제공, 요청 언어(EN/KO)에 맞게 응답
- **예시 프롬프트 칩** — 클릭 한 번으로 자주 쓰는 검색 유형 자동 입력
- **추천 근거 표시** — AI가 왜 이 게임들을 골랐는지 한 문단으로 설명

### 포인트 상점
- **Steam Points 시스템** — 기본 1,000 포인트 지급, 프로필 배경·뱃지·이모티콘 등 12종 아이템 구매
- **잔액 관리** — 포인트 차감 후 서버 반영, 보유 아이템 중복 구매 방지

### 커뮤니티 & 뉴스
- **커뮤니티 허브** — 포스트 피드, 좋아요, 인기 게임·태그 사이드바
- **스토어 뉴스** — 업데이트·패치·이벤트 피드, 카드형 레이아웃

### 다국어 지원 (i18n)
- **EN / KO 실시간 전환** — 헤더 언어 선택기, 세션에 언어 상태 저장
- **200개 이상 번역 키** — UI 텍스트 전체 커버, Noto Sans KR 한국어 폰트 적용
- **한국어 레이아웃 최적화** — `white-space: nowrap`으로 한글 자모 분리 방지

---

## 기술 스택

| 영역 | 기술 |
|------|------|
| 프론트엔드 | Vanilla JavaScript (ES Modules), CSS3 |
| 빌드 도구 | Vite 8 |
| 백엔드 | Node.js, Express 5 |
| 데이터베이스 | MongoDB, Mongoose |
| 인증 | JWT (jsonwebtoken), bcryptjs |
| AI | OpenAI API (gpt-4o-mini) |
| 폰트 | Google Fonts — Noto Sans KR |
| 개발 도구 | nodemon, concurrently |

---

## 프로젝트 구조

```
steam-clone/
├── server/                     # Express 백엔드
│   ├── index.js                # 앱 진입점, MongoDB 연결
│   ├── middleware/
│   │   └── auth.js             # JWT 인증 미들웨어
│   ├── models/
│   │   ├── User.js             # 유저 스키마
│   │   └── Review.js           # 리뷰 스키마
│   └── routes/
│       ├── auth.js             # 회원가입 / 로그인
│       ├── user.js             # 프로필, 장바구니, 위시리스트 등
│       ├── reviews.js          # 리뷰 CRUD
│       └── ai.js               # AI 게임 추천
│
├── src/
│   ├── components/
│   │   ├── shell.js            # 헤더·네비바·푸터 주입
│   │   ├── Header/
│   │   ├── Navbar/
│   │   └── GameCard/
│   │       ├── renderGames.js  # 게임 카드·그리드·컴팩트 리스트 렌더러
│   │       └── gamecard.css
│   │
│   ├── data/
│   │   └── games.js            # 50개 게임 목업 데이터 (5개 배치 통합)
│   │
│   ├── pages/                  # 페이지별 JS (16개 페이지)
│   │   ├── home.js
│   │   ├── game.js
│   │   ├── search.js
│   │   ├── cart.js / wishlist.js
│   │   ├── login.js / signup.js
│   │   ├── profile.js / account.js
│   │   ├── community.js / news.js
│   │   ├── points.js
│   │   ├── ai.js
│   │   └── ...
│   │
│   ├── styles/
│   │   ├── global.css          # 전역 변수, 컨테이너, 공통 컴포넌트
│   │   ├── home.css / game.css / search.css
│   │   ├── auth.css / ai.css
│   │   └── ...
│   │
│   └── utils/
│       ├── api.js              # fetch 래퍼, JWT 토큰 관리
│       ├── sync.js             # 서버 → localStorage 동기화
│       ├── session.js          # 로그인 세션 관리
│       ├── cart.js / wishlist.js / reviews.js
│       └── i18n.js             # 다국어 번역 시스템
│
├── *.html                      # 16개 HTML 페이지
├── vite.config.js
├── package.json
└── .env                        # 환경 변수 (git 제외)
```

---

## 시작하기

### 사전 요구사항

- Node.js 18 이상
- MongoDB (로컬 설치 또는 [MongoDB Atlas](https://cloud.mongodb.com) 클라우드)
- OpenAI API 키 ([platform.openai.com](https://platform.openai.com/api-keys)) — AI 추천 기능 사용 시

### 설치 및 실행

```bash
# 1. 레포지토리 클론
git clone https://github.com/YOUR_USERNAME/steam-clone.git
cd steam-clone

# 2. 의존성 설치
npm install

# 3. 환경 변수 설정
cp .env.example .env
# .env 파일을 열어 값 입력 (아래 환경 변수 섹션 참고)

# 4. 프론트엔드 + 백엔드 동시 실행
npm run dev:all
```

| 서버 | 주소 |
|------|------|
| 프론트엔드 (Vite) | http://localhost:5173 |
| 백엔드 (Express) | http://localhost:3001 |

### 스크립트

```bash
npm run dev          # 프론트엔드만 실행
npm run dev:server   # 백엔드만 실행
npm run dev:all      # 프론트엔드 + 백엔드 동시 실행
npm run build        # 프로덕션 빌드
```

---

## 환경 변수

프로젝트 루트에 `.env` 파일을 생성하고 아래 값을 입력합니다.

```env
# MongoDB 연결 URI
# 로컬: mongodb://localhost:27017/steam_clone
# Atlas: mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/steam_clone
MONGO_URI=mongodb://localhost:27017/steam_clone

# JWT 서명 시크릿 (임의의 긴 문자열로 변경 권장)
JWT_SECRET=your-secret-key-here

# Express 서버 포트
PORT=3001

# OpenAI API 키 (AI 게임 추천 기능에 필요)
OPENAI_API_KEY=sk-proj-...
```

> **참고:** OpenAI API 키 없이도 AI 추천 기능을 제외한 모든 기능이 정상 동작합니다.  
> MongoDB 없이도 localStorage 기반으로 프론트엔드 기능을 모두 사용할 수 있습니다.

---

## 페이지 구성

| URL | 페이지 | 설명 |
|-----|--------|------|
| `/` | 홈 | Featured 슬라이더, 탑셀러, 특가, 전체 게임 |
| `/game.html?id=1` | 게임 상세 | 히어로 이미지, 구매 옵션, 리뷰, 유사 게임 |
| `/search.html` | 검색 | 키워드·필터·정렬 조합 검색 |
| `/cart.html` | 장바구니 | 담긴 게임 목록, 총액, 구매 |
| `/wishlist.html` | 위시리스트 | 찜한 게임 관리 |
| `/ai.html` | AI 추천 | 자연어 입력 → GPT-4o-mini 게임 추천 |
| `/login.html` | 로그인 | JWT 인증 |
| `/signup.html` | 회원가입 | 계정 생성 |
| `/profile.html` | 프로필 | 보유 게임·활동 통계 |
| `/account.html` | 계정 설정 | 사용자명·언어·지역 변경 |
| `/points.html` | 포인트 상점 | 프로필 꾸미기 아이템 구매 |
| `/community.html` | 커뮤니티 | 포스트 피드, 좋아요 |
| `/news.html` | 뉴스 | 스토어 업데이트·공지 |
| `/about.html` | 소개 | 프로젝트 소개, 기술 스택 |
| `/support.html` | 지원 | FAQ |
| `/legal.html` | 법적 고지 | 이용약관, 개인정보처리방침 |

---

## API 명세

### 인증

| Method | Endpoint | 설명 | 인증 필요 |
|--------|----------|------|-----------|
| `POST` | `/api/auth/signup` | 회원가입, JWT + 동기화 데이터 반환 | X |
| `POST` | `/api/auth/login` | 로그인, JWT + 동기화 데이터 반환 | X |

### 유저

| Method | Endpoint | 설명 | 인증 필요 |
|--------|----------|------|-----------|
| `GET` | `/api/user/sync` | 장바구니·위시리스트 등 전체 동기화 | O |
| `POST` | `/api/user/cart/:gameId` | 장바구니 추가 | O |
| `DELETE` | `/api/user/cart/:gameId` | 장바구니 삭제 | O |
| `POST` | `/api/user/wishlist/:gameId` | 위시리스트 토글 | O |
| `POST` | `/api/user/follows/:gameId` | 팔로우 토글 | O |
| `PATCH` | `/api/user/profile` | 프로필 정보 수정 | O |
| `POST` | `/api/user/points/purchase` | 포인트 아이템 구매 | O |

### 리뷰

| Method | Endpoint | 설명 | 인증 필요 |
|--------|----------|------|-----------|
| `GET` | `/api/reviews/:gameId` | 게임 리뷰 목록 조회 | X |
| `POST` | `/api/reviews/:gameId` | 리뷰 작성 (게임당 1개 제한) | O |
| `DELETE` | `/api/reviews/:gameId` | 내 리뷰 삭제 | O |

### AI

| Method | Endpoint | 설명 | 인증 필요 |
|--------|----------|------|-----------|
| `POST` | `/api/ai/recommend` | 자연어 질문 → 게임 추천 | X |

### 헬스체크

| Method | Endpoint | 설명 |
|--------|----------|------|
| `GET` | `/api/health` | 서버 상태 확인 |

---

## 아키텍처 설계

### Cache-First 데이터 패턴

서버 응답을 기다리지 않고 localStorage에서 즉시 읽어 UI를 렌더링하고, 백그라운드에서 서버와 동기화합니다. MongoDB나 네트워크가 없어도 프론트엔드가 완전히 동작합니다.

```
페이지 로드
  └─ localStorage 즉시 읽기 → UI 렌더링 (동기)
  └─ syncFromServer() 비동기 실행 → localStorage 갱신

데이터 변경 (장바구니 추가 등)
  └─ localStorage 즉시 업데이트 → UI 즉시 반응
  └─ 서버 API 호출 (background, fire-and-forget)
```

### AI 추천 흐름

```
사용자 입력 (자연어 질문)
  └─ POST /api/ai/recommend
      └─ 50개 게임 카탈로그를 시스템 프롬프트에 포함
      └─ OpenAI gpt-4o-mini → JSON { ids, reason }
      └─ ids로 games 배열 필터링 → 클라이언트 반환
          └─ 게임 카드 렌더링 + 추천 근거 표시
```

### localStorage 키 목록

| 키 | 저장 내용 |
|----|----------|
| `steam_clone_jwt` | JWT 인증 토큰 |
| `steam_clone_session` | 로그인 세션 객체 |
| `steam_clone_cart` | 장바구니 (게임 전체 객체 배열) |
| `steam_clone_wishlist` | 위시리스트 (gameId 배열) |
| `steam_clone_reviews` | 유저 리뷰 데이터 |
| `steam_clone_points` | 포인트 잔액 |
| `steam_clone_owned_items` | 보유 포인트 아이템 |

---

## 라이선스

이 프로젝트는 학습 및 포트폴리오 목적으로 제작되었습니다.  
게임 이미지는 Steam CDN의 공개 URL을 사용하며 각 저작권은 해당 게임사에 있습니다.  
실제 Steam 서비스와 무관한 비공식 클론 프로젝트입니다.
