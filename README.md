# about-me

개인 포트폴리오 웹사이트 (정적 HTML/CSS/JS, GitHub Pages 배포)

## 구조
- `data.js` — **내용은 여기만 수정** (프로필, 뉴스, 학력, 경력, 논문, 프로젝트, 수상)
- `index.html`, `main.js`, `style.css` — 레이아웃/렌더링/디자인
- `assets/` — 프로필 사진, CV PDF 등

## 로컬에서 보기
`index.html`을 브라우저로 열거나:
```
python3 -m http.server 8000
```

## 배포
GitHub 저장소 Settings → Pages → Source를 **GitHub Actions**로 설정하면,
`main` 브랜치에 push할 때마다 자동 배포됩니다.
