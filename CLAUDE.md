# 펫피디아 (pet.tipspedia.kr)

강아지 견종과 고양이 묘종별 성격, 털 빠짐, 유전 질환 특징부터 스트레스를 해소하는 사냥놀이·노즈워크·사료·건강 관리 기준까지 공식 수의학·행동학 출처로 정리하는 반려동물 백과. `tipspedia.kr`·`notebook.tipspedia.kr`과 같은 Astro(AstroPaper v6) + Cloudflare Workers 정적 에셋 서빙 구조를 사용한다.

## 구조 (Astro + AstroPaper)

- **웹폰트를 내려받지 않는다** — `tipspedia.kr`·`notebook.tipspedia.kr`과 동일하게 시스템 한글 폰트(`Pretendard, "Pretendard Variable", "Noto Sans KR", ...`)를 사용하여 모바일 LCP 지연을 제거하고 PageSpeed 100점을 달성한다.
- **서드파티 쿠키·비캐시 외부 이미지를 쓰지 않는다** — 본문과 목록에 외부 트래킹 배너/이미지를 두지 않아 Best Practices·Performance 감점 요인을 원천 차단한다.
- **빌드타임 자동 목차 & 핵심 기준 카드** — `src/pages/[desk]/[slug].astro`에서 `keySpecs` 요약 표와 `h2`/`h3` 기반 자동 목차(`목차`), 반응형 가로 스크롤 표(`.table-wrap`)를 렌더링한다.

| 경로 | 내용 |
|---|---|
| `content/<데스크>/<slug>.md` | 글 한 편 = 파일 하나. 데스크: `dog` `cat` `play` `blog` (주소는 `/<데스크>/<slug>/`) |
| `content/pages/*.md` | 소개(`about`)·편집 원칙(`editorial`)·개인정보처리방침(`privacy`)·이용약관(`terms`)·문의(`contact`) |
| `site.config.mjs` | 사이트 이름, 네이버·구글 소유확인 메타, 데스크 4개 설정 |
| `src/config.ts` | `site.config.mjs`를 AstroPaper 설정 형태로 변환 |
| `src/content.config.ts` | 콘텐츠 컬렉션 스키마(zod) |
| `src/layouts/{Layout,PostLayout}.astro` | 공통 head(메타·robots·JSON-LD·다크모드)와 글 상세 틀 |
| `src/pages/` | 홈·`/posts`(전체글)·`/desks/<데스크>`(데스크별)·`/tags`·`/archives`·`/search`·글 상세(`/<데스크>/<slug>/`)·정책 문서·`rss.xml`·`robots.txt` |
| `scripts/check-content.mjs` | 글자 수(공백 제외 2,000자)·출처(2곳) 게이트 |

## 명령

```bash
npm install          # 의존성 설치
npm run dev          # http://localhost:4321 개발 서버
npm run check        # 글자 수·출처 게이트 + astro check + npm run build (CI와 동일)
npm run build        # 빌드 → dist/ (Pagefind 검색 색인 postbuild 자동 생성)
npm run preview      # dist/ 미리보기
npm run deploy       # npm run check && npx wrangler deploy
```

## 배포 — Cloudflare Workers (정적 에셋)

- Worker 이름 `pet-tipspedia`, 도메인 `pet.tipspedia.kr`. Worker 스크립트 없이 `dist/`를 정적 에셋으로만 서빙한다 (`wrangler.jsonc`).
- 헤더(캐시·보안)는 `public/_headers`, 레거시 목록 경로(`/dog` → `/desks/dog/` 등) 301 리다이렉트는 `public/_redirects`.
