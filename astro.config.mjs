// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages: https://tjsrjs8282.github.io/oculus/
export default defineConfig({
  site: 'https://tjsrjs8282.github.io',
  base: '/oculus',
  // 기존 2020년 버전의 *.html 주소(oculus.html, games.html …)를 그대로 유지한다.
  build: { format: 'file' },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  // 페이지마다 <meta>로 들어가는 보안 정책(CSP). GitHub Pages는 응답 헤더를 바꿀 수 없다.
  // 우리 스크립트는 빌드가 해시를 계산해 넣으므로, 밖에서 끼워 넣은 코드는 실행되지 않는다.
  // 새 외부 주소(영상·폰트·API)를 쓰면 여기에 더해야 한다. dev에서는 적용되지 않는다.
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        'frame-src https://www.youtube-nocookie.com',
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
      ],
      // 요소마다 style="--i:1" 같은 값을 쓰고 있어 인라인 스타일은 허용한다.
      styleDirective: { resources: ["'self'", "'unsafe-inline'"] },
    },
  },
  // 마크다운은 쓰지 않는다. 켜 두면 빌드 때마다 위 정책을 끄라는 경고가 나와서 끈다.
  markdown: { syntaxHighlight: false },
  integrations: [
    sitemap({
      // 레거시 주소는 새 페이지로 리다이렉트만 하므로 사이트맵에서 뺀다.
      filter: (page) => !/\/(rift|riftpc|oculusSetting|404)(\.html)?$/.test(page),
      // 내부 링크·canonical과 같은 *.html 주소로 맞춘다.
      serialize: (item) => {
        const url = new URL(item.url);
        if (!url.pathname.endsWith('/') && !url.pathname.endsWith('.html')) url.pathname += '.html';
        return { ...item, url: url.href };
      },
    }),
  ],
});
