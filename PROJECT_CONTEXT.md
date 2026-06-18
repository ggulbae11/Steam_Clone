# PROJECT_CONTEXT

## Project Summary

* **프로젝트 목적**: Steam 게임 스토어 풀스택 클론코딩 (학습/포트폴리오 목적, 실 서비스 아님)
* **해결하려는 문제**: Steam UI/UX 재현 + 풀스택 개발 학습 (프론트→백엔드 점진적 확장)
* **주요 기능**: 게임 브라우징/검색, 장바구니, 위시리스트, 로그인/회원가입, 리뷰, 포인트샵, 커뮤니티, 탐색 대기열, 프로필/계정 관리, EN/KO 다국어
* **비고**: 게임 데이터는 실제 Steam CDN 이미지 사용, 실제 결제 없음

---

## Current Goal

* **현재 목표**: 프론트엔드 완성 + 백엔드(Node.js/Express/MongoDB) 연동 완료
* **방금 완료**: 백엔드 서버 기초 구현 및 프론트 유틸 연동
* **다음 작업**: MongoDB 실행 후 전체 흐름 테스트 → 버그 수정

---

## Architecture

### 전체 구조

```
[Browser] ←→ [Vite Dev Server :5173] ←→ [Express API :3001] ←→ [MongoDB]
```

### 데이터 흐름 (Cache-first 패턴)

```
페이지 로드
  → localStorage에서 즉시 읽어 렌더링 (동기)
  → syncFromServer() 비동기 실행 → localStorage 갱신 (다음 렌더에 반영)

데이터 변경 (장바구니 추가 등)
  → localStorage 즉시 업데이트 (UI 즉시 반응)
  → 서버 API 호출 (background, fire-and-forget)

로그인/회원가입
  → API 호출 → JWT 토큰 수신 → localStorage 저장
  → 서버에서 sync 데이터 함께 수신 → localStorage 즉시 갱신
```

### Cache-first 선택 이유
- 기존 프론트 코드 대부분이 localStorage 동기 읽기 기반
- async/await 전환 시 수십 개 파일 연쇄 수정 필요
- 사용자 체감 속도 유지 (서버 없어도 작동)
- MongoDB 꺼져 있어도 localStorage fallback으로 기능 유지

### 주요 컴포넌트

| 레이어 | 역할 |
|--------|------|
| `src/components/shell.js` | 헤더/푸터 주입, 언어 전환, 세션 토글, syncFromServer 트리거 |
| `src/utils/api.js` | fetch 래퍼, JWT 토큰 관리 |
| `src/utils/sync.js` | 서버 → localStorage 동기화 |
| `src/utils/session.js` | 로그인 세션 (localStorage + API) |
| `src/utils/i18n.js` | EN/KO 번역 (translations 객체) |
| `server/index.js` | Express 앱 진입점 |
| `server/routes/` | auth / user / reviews API |
| `server/models/` | User / Review Mongoose 스키마 |

---

## Technology Stack

### 프론트엔드
- **Vite 8**: 빌드 도구, 개발 서버 (port 5173)
- **Vanilla JS ES Modules**: React 없음, DOM 조작은 innerHTML 방식
- **CSS3 custom**: 프레임워크 없음
- **Google Fonts Noto Sans KR**: 한국어 폰트

### 백엔드
- **Node.js + Express 5**: REST API 서버 (port 3001)
- **Mongoose + MongoDB**: ODM + 데이터베이스
- **bcryptjs**: 비밀번호 해싱
- **jsonwebtoken**: JWT 인증 (30일 만료)
- **cors**: Vite origin(`localhost:5173`) 허용
- **dotenv**: 환경변수
- **nodemon**: 개발 시 서버 자동 재시작
- **concurrently**: 프론트+백 동시 실행

### 사용하지 않기로 결정한 기술
- **React**: 학습 목적 Vanilla JS 고수
- **별도 backend 레포**: 단일 레포(모노레포) 유지

---

## Key Decisions

### [단일 레포 구조]
결정: 프론트/백엔드를 하나의 레포에서 관리  
이유: 소규모 학습 프로젝트, 관리 복잡도 최소화  
영향: `package.json` 하나에 모든 의존성, `"type": "module"` 적용  
관련 컴포넌트: package.json, server/index.js

### [Cache-first 데이터 패턴]
결정: localStorage를 UI의 즉시 읽기 소스로 유지, 서버는 비동기 동기화  
이유: 기존 동기 코드 대규모 리팩토링 회피, 오프라인/서버 없이도 동작 보장  
영향: 모든 읽기 함수는 localStorage 기반 유지, 쓰기 함수만 API 추가 호출  
관련 컴포넌트: cart.js, wishlist.js, reviews.js, sync.js

### [게임 데이터 위치]
결정: 게임 데이터는 JS 파일(`src/data/`) 유지, DB에 넣지 않음  
이유: 게임 데이터는 정적(변경 안 됨), DB 마이그레이션 복잡도 불필요, async 렌더링 전환 비용 과다  
영향: `games.js` import 유지, 서버는 게임 API 엔드포인트 없음  
관련 컴포넌트: src/data/games.js, 모든 페이지 JS

### [JWT 토큰 저장 위치]
결정: `steam_clone_jwt` 키로 localStorage에 저장  
이유: httpOnly 쿠키는 CORS + 개발 환경 설정 복잡, 학습 프로젝트이므로 단순화  
영향: XSS 취약점 이론상 존재하나 실 서비스 아님  
관련 컴포넌트: src/utils/api.js

### [Mock 로그인 기능 유지]
결정: `toggleMockLogin()` (TarnishedKim 계정) 삭제하지 않음  
이유: API 없이 빠른 UI 테스트 용도로 개발 편의성 유지  
영향: 헤더에 "테스트 로그인" 버튼 유지  
관련 컴포넌트: session.js, shell.js

### [다국어 방식]
결정: 서버에서 번역 제공하지 않고 클라이언트 translations 객체 사용  
이유: 정적 문자열이므로 API 불필요, 코드 간결  
영향: `src/utils/i18n.js`의 translations 객체가 모든 번역 포함  
관련 컴포넌트: src/utils/i18n.js

### [헤더 구조]
결정: 검색창을 헤더가 아닌 `.store-navbar`(하단 네비바)에 배치  
이유: 헤더에 검색창 배치 시 로고+메뉴+설치버튼+검색+언어+위시+장바구니+프로필 요소 겹침 발생  
영향: 실제 Steam 구조와 동일한 2단 헤더 구조  
관련 컴포넌트: shell.js, header.css, navbar.css

---

## Data Structures

### MongoDB: User 스키마
```js
{
  username: String (unique, required),
  email: String (default: ""),
  passwordHash: String (required),
  region: String (default: "South Korea"),
  languageCode: String (default: "en"),
  points: Number (default: 1000),
  ownedItems: [String],       // 포인트샵 아이템 ID 배열
  cart: [Number],             // gameId 배열
  wishlist: [Number],         // gameId 배열
  followedGames: [Number],    // gameId 배열
  timestamps: true
}
```

### MongoDB: Review 스키마
```js
{
  gameId: Number (required),
  userId: ObjectId (ref: User, required),
  author: String (required),
  rating: "recommended" | "not_recommended",
  text: String (required),
  timestamps: true
}
// 복합 unique index: { gameId, userId } → 게임당 유저 1리뷰
```

### Game 데이터 구조 (JS 파일, DB 아님)
```js
{
  id: Number,
  title: String,
  price: Number,           // 0이면 무료
  discount: Number,        // 할인율 %, 없으면 0
  category: String,        // "RPG"|"Action"|"Shooter"|...
  image: String,           // Steam CDN URL (header.jpg)
  heroImage: String,       // Steam CDN URL (library_hero.jpg)
  shortDescription: String,
  longDescription: String,
  tags: [String],
  developer: String,
  publisher: String,
  releaseDate: String,     // "YYYY-MM-DD"
  reviewSummary: String,   // "Overwhelmingly Positive"|"Very Positive"|...
  reviewCount: String,     // "728,412" (쉼표 포함 문자열)
  featured: Boolean,
  topSeller: Boolean,
  trending: Boolean,
  platforms: [String]      // ["Windows"]
}
```

### localStorage 키 목록
```
steam_clone_jwt             → JWT 토큰 (문자열)
steam_clone_session         → 세션 객체 JSON
steam_clone_cart            → 게임 전체 객체 배열 JSON (ID만 아님)
steam_clone_wishlist        → gameId 숫자 배열 JSON
steam_clone_followed        → gameId 숫자 배열 JSON
steam_clone_reviews         → { [gameId]: [{author,rating,text,date}] } JSON
steam_clone_points          → 포인트 숫자 문자열
steam_clone_owned_items     → 포인트샵 아이템 ID 배열 JSON
steam_clone_community_likes → { [postId]: {liked, count} } JSON
steam_clone_recent_views    → gameId 배열 JSON (탐색 대기열용)
steam_clone_recent_searches → 검색어 배열 JSON
steam_clone_hidden_games    → gameId 배열 JSON
steam_clone_accounts        → 구버전 로컬 계정 (레거시, 신규 코드에서 참조 금지)
```

### API 엔드포인트
```
POST   /api/auth/signup              → { token, user, sync }
POST   /api/auth/login               → { token, user, sync }
GET    /api/user/sync                → { cart, wishlist, followedGames, points, ownedItems, region, languageCode }
POST   /api/user/cart/:gameId        → { ok }
DELETE /api/user/cart/:gameId        → { ok }
POST   /api/user/wishlist/:gameId    → { ok, isWishlisted }
POST   /api/user/follows/:gameId     → { ok, isFollowing }
PATCH  /api/user/profile             → { ok }
POST   /api/user/points/purchase     → { ok, newPoints }
GET    /api/reviews/:gameId          → [{author, rating, text, date}]
POST   /api/reviews/:gameId          → { ok }
DELETE /api/reviews/:gameId          → { ok }
GET    /api/health                   → { ok: true }
```

### JWT payload
```js
{ id: ObjectId, username: String }
// 만료: 30일
```

### 세션 객체 구조 (localStorage)
```js
{
  isLoggedIn: Boolean,
  profileName: String,
  avatarInitial: String,    // username[0].toUpperCase()
  notifications: Number,
  region: String,
  language: String,         // "English" | "Korean"
  languageCode: String      // "en" | "ko"
}
```

---

## Important Constraints

1. **게임 데이터는 절대 DB로 이전하지 않는다** — async 렌더링 전환 비용이 너무 크고 정적 데이터임
2. **`"type": "module"`이 package.json에 설정됨** — require() 사용 불가, 모두 import/export
3. **장바구니 localStorage 키는 반드시 `steam_clone_cart`** — 구버전 `"cart"` 키 삭제됨
4. **장바구니는 gameId만이 아닌 전체 게임 객체를 저장** — cart 페이지가 게임 상세 정보 필요
5. **서버는 cart를 gameId 배열로 저장** — sync 시 games 배열에서 전체 객체로 변환 필요
6. **`toggleMockLogin()`은 API를 호출하지 않음** — 개발 편의 전용 로컬 기능
7. **한국어 메뉴 링크에 `white-space: nowrap` 필수** — 없으면 한글 자모가 세로로 분리됨
8. **CORS origin은 `http://localhost:5173`으로 고정** — 배포 시 변경 필요
9. **reviews.addReview/deleteReview는 async 함수** — 호출부에서 await 또는 .then() 사용
10. **wishlist.toggleWishlist() 반환값**: 구버전 `{ ids, isWishlisted }` → 신버전 `{ isWishlisted }` — ids 없음

---

## Completed Work

- [x] Steam UI 클론 (헤더/네비바/푸터/게임카드/피처드 슬라이더)
- [x] 16개 HTML 페이지 + 대응 JS 파일 생성
- [x] EN/KO 다국어 i18n 시스템 (번역 키 200개+)
- [x] 로그인/회원가입 (localStorage → MongoDB 연동)
- [x] 게임 상세 페이지 (구매/위시/팔로우/리뷰)
- [x] 리뷰 시스템 (작성/삭제/중복 방지/서버 동기화)
- [x] 장바구니/위시리스트 (localStorage + 서버 동기화)
- [x] 탐색 대기열
- [x] 검색 (필터/정렬/URL 파라미터 `?q=`, `?tag=`, `?category=`, `?discount=`)
- [x] 커뮤니티 허브 (포스트 피드/좋아요/인기게임/태그클라우드)
- [x] 뉴스 페이지
- [x] 포인트 상점 (포인트 차감/아이템 구매/서버 동기화)
- [x] 프로필/계정 설정 페이지
- [x] 지원(FAQ) / 소개 / 법적 고지 페이지
- [x] Noto Sans KR 한국어 폰트 적용
- [x] 반응형 헤더 (960px/640px 분기점)
- [x] Express 서버 + MongoDB 모델 + API 라우터 구현
- [x] JWT 인증 미들웨어
- [x] 프론트 유틸 API 연동 (session/cart/wishlist/reviews/account/points)
- [x] shell.js에 syncFromServer() 자동 호출
- [x] about.html/support.html 템플릿 리터럴 버그 수정
- [x] 미사용 gameDetail.js 삭제
- [x] 검색 URL 파라미터(`?tag=`, `?category=`, `?discount=`) 지원 추가
- [x] game.js 개발자 뉴스 데드링크 수정 (`href="#"` → `/news.html`)

---

## Current State

### 완료
- 프론트엔드 16개 페이지 모두 기능 구현
- 백엔드 서버 코드 작성 완료
- 프론트-백 연동 코드 작성 완료

### 진행 중
- MongoDB 실제 연결 테스트 미실시 (코드만 작성된 상태)
- 전체 흐름 E2E 테스트 미실시

### 미완료
- 실제 테스트 및 버그 수정
- 커뮤니티 좋아요 서버 동기화 (현재 localStorage만)
- 탐색 대기열/최근 본 게임/최근 검색어 서버 동기화 (현재 localStorage만)

---

## Known Issues

1. **session.js의 `applySyncData` 함수**: `window.__steamGames__` 전역 변수가 설정되지 않아 로그인 직후 cart ID → 게임 객체 변환 실패 가능. `sync.js`의 `syncFromServer`는 직접 import로 해결되어 있으나 `session.js` 내부 `applySyncData`는 별도 수정 필요
2. **구버전 `steam_clone_accounts`**: 기존 localStorage 계정 데이터 레거시로 남아있음, MongoDB 계정과 충돌 없지만 정리 가능
3. **community.js 포스트 작성자**: 랜덤 닉네임 배열에서 선택됨, 실제 로그인 유저 이름 미사용
4. **커뮤니티 좋아요**: localStorage만 사용, 서버 미연동
5. **탐색 대기열 관련 데이터**: 큐, 숨긴 게임, 최근 본 게임 모두 localStorage만

---

## Open Questions

1. MongoDB 로컬 설치 vs Atlas(클라우드) 중 어떤 걸 사용할지 미결
2. 배포 계획 여부 (Vercel + Railway/Render 조합 등)
3. 커뮤니티 포스트 데이터를 DB화할지 (현재 더미 데이터)
4. `toggleMockLogin` (테스트 로그인 버튼)을 나중에 제거할지

---

## File Structure

```
C:\Clone_Project\Steam_Clone\
├── .env                          ← MONGO_URI, JWT_SECRET, PORT (git 제외)
├── .gitignore                    ← node_modules/, dist/, .env
├── package.json                  ← "type":"module", scripts(dev/dev:server/dev:all)
├── PROJECT_CONTEXT.md            ← 이 파일
├── vite.config.js
│
├── server/
│   ├── index.js                  ← Express 앱, MongoDB 연결, 라우터 등록
│   ├── middleware/
│   │   └── auth.js               ← JWT requireAuth 미들웨어
│   ├── models/
│   │   ├── User.js               ← 유저 스키마
│   │   └── Review.js             ← 리뷰 스키마 (gameId+userId unique)
│   └── routes/
│       ├── auth.js               ← POST /signup, POST /login
│       ├── user.js               ← GET /sync, cart/wishlist/follows/profile/points
│       └── reviews.js            ← GET|POST|DELETE /:gameId
│
├── src/
│   ├── components/
│   │   ├── shell.js              ← initShell(), syncFromServer 자동 호출
│   │   ├── Header/header.css
│   │   ├── Navbar/navbar.css     ← 검색창(.navbar-search) 포함
│   │   └── GameCard/renderGames.js
│   │
│   ├── data/
│   │   ├── games.js              ← 전체 게임 배열 (5개 배치 통합)
│   │   └── gamesBatch{One~Five}.js
│   │
│   ├── pages/
│   │   ├── home.js
│   │   ├── game.js               ← 리뷰 서버 sync 포함
│   │   ├── search.js             ← ?q=/?tag=/?category=/?discount= 지원
│   │   ├── cart.js               ← removeFromCart 유틸 사용
│   │   ├── wishlist.js
│   │   ├── discovery.js
│   │   ├── login.js              ← async signIn
│   │   ├── signup.js             ← async signUp
│   │   ├── profile.js            ← 로그인 필요
│   │   ├── account.js            ← API patch 연동
│   │   ├── community.js
│   │   ├── news.js
│   │   ├── points.js             ← API purchase 연동
│   │   ├── support.js
│   │   └── about.js              ← initShell만 (about.html/legal.html 공유)
│   │
│   ├── styles/
│   │   ├── global.css            ← Noto Sans KR 폰트
│   │   ├── home.css
│   │   ├── game.css
│   │   ├── auth.css              ← 로그인/회원가입/리뷰 섹션
│   │   ├── page.css              ← 신규 페이지 공통 레이아웃
│   │   ├── search.css
│   │   └── discovery.css
│   │
│   └── utils/
│       ├── api.js                ← fetch 래퍼, JWT 관리 (신규)
│       ├── sync.js               ← syncFromServer() (신규)
│       ├── session.js            ← async signIn/signUp
│       ├── cart.js               ← steam_clone_cart 키, 전체 객체 저장
│       ├── wishlist.js           ← API 연동
│       ├── reviews.js            ← async addReview/deleteReview, syncReviews
│       ├── i18n.js               ← t(), localizeXxx()
│       ├── discovery.js
│       ├── price.js
│       └── gameDetails.js
│
├── index.html
├── game.html
├── search.html
├── cart.html
├── wishlist.html
├── discovery.html
├── login.html
├── signup.html
├── profile.html
├── account.html
├── community.html
├── news.html
├── points.html
├── support.html
├── about.html                    ← 정적 HTML (템플릿 리터럴 버그 수정 완료)
└── legal.html                    ← about.js 재사용
```

---

## Next Tasks

1. **[필수] MongoDB 연결 테스트**
   - MongoDB 로컬 설치 확인 (`mongod` 실행 가능한지)
   - `npm run dev:all` → 서버 콘솔 "MongoDB connected" 확인
   - `GET /api/health` 응답 확인

2. **[필수] session.js `applySyncData` 버그 수정**
   - `window.__steamGames__` 전역 변수 미설정으로 로그인 직후 cart 변환 실패
   - 해결: `applySyncData`에서 cart 변환 로직 제거, sync.js에만 위임

3. **[필수] 회원가입/로그인 E2E 테스트**
   - 회원가입 → DB User 문서 생성 확인
   - 로그인 → JWT 반환 → localStorage 저장 확인

4. **[권장] 커뮤니티 좋아요 서버 연동**
   - User 모델 communityLikes 필드 추가 또는 별도 컬렉션

5. **[권장] 탐색 대기열/최근 본 게임 서버 연동**
   - User 모델 recentViews, hiddenGames 필드 추가

6. **[선택] 전체 테스트 후 버그 픽스**

---

## Session Handoff

### 실행 방법
```bash
# MongoDB 먼저 실행 (로컬 설치 시)
mongod

# 프론트+백 동시 실행
cd C:\Clone_Project\Steam_Clone
npm run dev:all

# 프론트: http://localhost:5173
# 백엔드: http://localhost:3001
```

### 환경변수 (.env)
```
MONGO_URI=mongodb://localhost:27017/steam_clone
JWT_SECRET=steam-clone-super-secret-key-change-in-production
PORT=3001
```

### 코드 작성 규칙
- 모든 파일은 ES Modules (`import/export`), `require()` 절대 사용 금지
- 게임 데이터는 `src/data/games.js`에서 import, DB 쿼리 없음
- 새 페이지 추가 시 반드시 `initShell()` 호출 (헤더/푸터 주입)
- 새 번역 키 추가 시 `src/utils/i18n.js`의 `translations.en`과 `translations.ko` 양쪽에 추가

### 핵심 주의사항
- `steam_clone_cart`는 gameId 배열이 아닌 **전체 게임 객체 배열** 저장
- 서버의 `User.cart`는 **gameId 숫자 배열** — sync 시 games 배열로 변환 필요
- `reviews.addReview()`와 `reviews.deleteReview()`는 **async 함수**
- `wishlist.toggleWishlist()` 반환값: `{ isWishlisted: Boolean }` (ids 없음)
- 구버전 `steam_clone_accounts` localStorage 키는 레거시, 신규 코드에서 참조 금지
