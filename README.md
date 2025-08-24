# 라이트나노코팅 — Next.js + Tailwind 스타터

이 폴더는 라이트나노코팅 랜딩 페이지(원페이지)를 바로 배포할 수 있도록 만들어진 **초보자 친화형** 템플릿입니다.

## 1) 준비물
- Node.js 18 이상 (https://nodejs.org)
- GitHub 계정 (https://github.com)
- Vercel 계정 (https://vercel.com) — GitHub로 로그인하면 편합니다.

## 2) 로컬에서 실행
```bash
# 설치
npm install

# 개발 서버 실행
npm run dev

# 브라우저에서 접속
http://localhost:3000
```

## 3) GitHub에 올리기
```bash
git init
git add .
git commit -m "init: lightnano landing"
# GitHub에서 새 저장소를 만든 후, 아래처럼 연결
git branch -M main
git remote add origin https://github.com/사용자이름/lightnano.git
git push -u origin main
```

## 4) Vercel로 배포
1. https://vercel.com 에서 로그인 → `Add New Project`
2. 방금 만든 GitHub 저장소 선택
3. 프레임워크는 자동으로 **Next.js** 감지 → `Deploy`
4. 배포가 끝나면 `https://프로젝트명.vercel.app` 도메인이 생깁니다.

## 5) 도메인 연결(선택)
- 가비아/카페24 등에서 도메인 구매 후, Vercel의 **Domains** 메뉴에서 연결하세요.
- `www.lightnano.co.kr` 같은 형태로 운영 가능

## 6) 내용 수정 위치
- 메인 화면: `app/page.jsx`
- 전역 스타일: `app/globals.css`
- 메타데이터(타이틀/설명): `app/layout.jsx`

## 7) 추가 라이브러리
- framer-motion (모션)
- lucide-react (아이콘)
- Tailwind CSS

## 8) 빌드 및 재배포
- 코드 수정 후 GitHub에 push하면 Vercel이 자동으로 재배포합니다.
