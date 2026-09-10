import { parseRoute, allPaths, SITE_URL } from './src/lib/routes';
import { renderRouteBody, buildSitemap } from './src/lib/prerender';
import { seoFor, breadcrumbJsonLd } from './src/lib/seo';

interface Fetcher {
  fetch(input: Request | string, init?: RequestInit): Promise<Response>;
}

export interface Env {
  ASSETS: Fetcher;
}

const CANONICAL_HOST = 'pet.tipspedia.kr';

const escapeAttr = (value: string) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/**
 * 빌드 산출물인 index.html 한 장을 받아 라우트별 메타와 본문을 갈아 끼운다.
 * 크롤러는 자바스크립트 실행 전에도 완성된 문서를 받고, 브라우저에서는
 * React가 마운트되면서 같은 화면을 인터랙티브하게 다시 그린다.
 */
function injectRoute(html: string, pathname: string): string {
  const route = parseRoute(pathname);
  const seo = seoFor(route, pathname);
  const body = renderRouteBody(route);

  let out = html;

  out = out.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeAttr(seo.title)}</title>`);
  out = out.replace(
    /<meta name="description" content="[^"]*"\s*\/>/,
    `<meta name="description" content="${escapeAttr(seo.description)}" />`,
  );
  out = out.replace(
    /<link rel="canonical" href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${escapeAttr(seo.canonical)}" />`,
  );
  out = out.replace(
    /<meta property="og:url" content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${escapeAttr(seo.canonical)}" />`,
  );
  out = out.replace(
    /<meta property="og:title" content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${escapeAttr(seo.title)}" />`,
  );
  out = out.replace(
    /<meta property="og:description" content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${escapeAttr(seo.description)}" />`,
  );
  out = out.replace(
    /<meta name="twitter:title" content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${escapeAttr(seo.title)}" />`,
  );
  out = out.replace(
    /<meta name="twitter:description" content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${escapeAttr(seo.description)}" />`,
  );

  // 홈이 아닌 페이지는 홈용 WebSite/FAQPage 그래프 대신 그 페이지의 구조화 데이터를 쓴다.
  const extraLd = [seo.jsonLd, breadcrumbJsonLd(route)].filter(Boolean);
  if (extraLd.length) {
    const tags = extraLd
      .map((ld) => `<script type="application/ld+json">${JSON.stringify(ld)}</script>`)
      .join('\n    ');
    out = out.replace('</head>', `    ${tags}\n  </head>`);
  }

  out = out.replace('<div id="root"></div>', `<div id="root">${body}</div>`);

  return out;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    // workers.dev로 들어온 요청은 색인이 두 도메인으로 갈리지 않게 정본으로 넘긴다.
    if (url.hostname.endsWith('.workers.dev')) {
      return Response.redirect(`https://${CANONICAL_HOST}${url.pathname}${url.search}`, 301);
    }

    // 품종·가이드가 늘어나도 sitemap이 따라오도록 라우트 목록에서 직접 만든다.
    if (url.pathname === '/sitemap.xml') {
      const body = buildSitemap(allPaths(), new Date().toISOString().slice(0, 10));
      return new Response(body, {
        headers: {
          'Content-Type': 'application/xml; charset=utf-8',
          'Cache-Control': 'public, max-age=3600',
        },
      });
    }

    if (url.pathname === '/robots.txt') {
      return new Response(
        `User-agent: *\nAllow: /\n\nUser-agent: Yeti\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
        { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
      );
    }

    const assetResponse = await env.ASSETS.fetch(request);
    const contentType = assetResponse.headers.get('content-type') ?? '';

    if (!contentType.includes('text/html')) {
      const headers = new Headers(assetResponse.headers);
      headers.set('X-Content-Type-Options', 'nosniff');
      headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
      if (url.pathname.startsWith('/assets/')) {
        headers.set('Cache-Control', 'public, max-age=31536000, immutable');
      }
      return new Response(assetResponse.body, { status: assetResponse.status, headers });
    }

    const html = await assetResponse.text();
    const route = parseRoute(url.pathname);
    const injected = injectRoute(html, url.pathname);

    return new Response(injected, {
      status: route.kind === 'notFound' ? 404 : 200,
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'public, max-age=0, must-revalidate',
        'X-Content-Type-Options': 'nosniff',
        'Referrer-Policy': 'strict-origin-when-cross-origin',
      },
    });
  },
};
