# Netlify 배포 가이드

1. GitHub에 레포를 푸시합니다.
2. Netlify에서 새 사이트를 생성하고 레포지토리를 연결합니다.
   - 빌드 커맨드: `npm run build`
   - Publish 디렉터리: `dist`
3. 환경변수 설정: Netlify Site 설정 > Build & deploy > Environment > Environment variables에 `VITE_NEIS_API_KEY` 값을 추가합니다.
4. SPA 라우팅을 위해 프로젝트 루트에 `netlify.toml`과 `public/_redirects`가 추가되어 있습니다.

로컬에서 빌드 및 테스트:

```bash
npm install
npm run build
# 빌드 후 미리보기
npm run preview
# 또는 (serve가 설치된 경우)
npx serve dist
```

Netlify CLI로 수동 배포:

```bash
npm install -g netlify-cli
netlify login
netlify deploy --prod --dir=dist
```

참고: Vite에서 클라이언트로 노출하려면 환경변수 이름이 `VITE_`로 시작해야 합니다. 코드에서는 `import.meta.env.VITE_NEIS_API_KEY`를 사용합니다.
