import { BREEDS_DATA } from '../data/breedsData';
import { PLAY_GUIDES_DATA } from '../data/playGuidesData';
import { ALL_BREED_HEALTH_PROFILES } from '../data/breedHealth';
import { BLOG_POSTS } from '../data/blogData';
import { Breed, PlayGuideItem, BlogPost } from '../types';
import { Route, SITE_URL, breedPath, guidePath, blogPath } from './routes';
import { breadcrumbFor } from './seo';
import { FAQS } from '../data/faqData';
import { CAT_INTRO, DOG_INTRO, PLAY_INTRO, QUIZ_INTRO, SectionIntro } from '../data/sectionIntros';
import { ABOUT_PAGE, CONTACT_PAGE, PRIVACY_PAGE, PageBlock, StaticPage } from '../data/staticPages';

/**
 * 크롤러가 자바스크립트를 실행하기 전에 읽는 본문을 만든다.
 * React가 마운트되면 같은 내용을 인터랙티브 UI로 다시 그리므로, 여기 문구는
 * 화면과 어긋나지 않게 데이터에서만 뽑는다.
 */

const esc = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const ul = (items: string[]) =>
  items.length ? `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>` : '';

const scoreLabel = (n: number) => `${n}/5`;

function breadcrumbHtml(route: Route): string {
  const items = breadcrumbFor(route);
  if (items.length < 2) return '';
  const parts = items.map((item, i) =>
    i === items.length - 1
      ? `<span>${esc(item.name)}</span>`
      : `<a href="${item.path}">${esc(item.name)}</a>`,
  );
  return `<nav aria-label="현재 위치">${parts.join(' &gt; ')}</nav>`;
}

function relatedBreedsHtml(breed: Breed): string {
  const siblings = BREEDS_DATA.filter(
    (b) => b.species === breed.species && b.id !== breed.id && b.size === breed.size,
  ).slice(0, 4);
  const fallback = BREEDS_DATA.filter((b) => b.species === breed.species && b.id !== breed.id).slice(0, 4);
  const list = siblings.length >= 2 ? siblings : fallback;
  return `<section><h2>함께 비교하면 좋은 ${breed.species === 'dog' ? '견종' : '묘종'}</h2><ul>${list
    .map((b) => `<li><a href="${breedPath(b)}">${esc(b.nameKo)} — ${esc(b.tagline)}</a></li>`)
    .join('')}</ul></section>`;
}

function breedHtml(breed: Breed): string {
  const speciesKo = breed.species === 'dog' ? '견종' : '묘종';
  const health = ALL_BREED_HEALTH_PROFILES[breed.id];

  const healthHtml = health
    ? `
      <section>
        <h2>${esc(breed.nameKo)}가 특히 약한 부위</h2>
        ${health.vulnerableParts
          .map(
            (p) =>
              `<article><h3>${esc(p.title)} (${esc(p.riskLevel)})</h3><p>${esc(p.description)}</p></article>`,
          )
          .join('')}
        <h2>${esc(breed.nameKo)}에게 잦은 질환과 조기 신호</h2>
        ${health.majorDiseases
          .map(
            (d) => `<article>
              <h3>${esc(d.name)}</h3>
              <p>${esc(d.whyVulnerable)}</p>
              <h4>이런 신호가 보이면 병원에 갑니다</h4>${ul(d.earlySigns)}
              <h4>집에서 할 수 있는 관리</h4>${ul(d.solutions)}
            </article>`,
          )
          .join('')}
        <h2>매일 하는 홈케어 루틴</h2>${ul(health.homeCareRoutine)}
      </section>`
    : '';

  return `
    ${breadcrumbHtml({ kind: 'breed', breed })}
    <article>
      <h1>${esc(breed.nameKo)} ${speciesKo} 특징 총정리 — 성격, 털 빠짐, 유전병, 놀이법</h1>
      <p><strong>${esc(breed.tagline)}</strong></p>
      <img src="${esc(breed.imageUrl)}" alt="${esc(breed.nameKo)} ${speciesKo}의 모습" width="800" height="600" />
      <p>${esc(breed.summary)}</p>

      <section>
        <h2>${esc(breed.nameKo)} 기본 정보</h2>
        <table>
          <tbody>
            <tr><th>품종명</th><td>${esc(breed.nameKo)} (${esc(breed.nameEn)})</td></tr>
            <tr><th>원산지</th><td>${esc(breed.origin)}</td></tr>
            <tr><th>크기</th><td>${esc(breed.size)}</td></tr>
            <tr><th>평균 체중</th><td>${esc(breed.averageWeight)}</td></tr>
            <tr><th>평균 수명</th><td>${esc(breed.lifespan)}</td></tr>
            <tr><th>털 유형</th><td>${esc(breed.coatType)}</td></tr>
            <tr><th>아파트 적합</th><td>${breed.apartmentFriendly ? '적합' : '충분한 공간과 운동량 필요'}</td></tr>
            <tr><th>초보자 적합</th><td>${breed.beginnerFriendly ? '적합' : '경험이 있으면 수월'}</td></tr>
          </tbody>
        </table>
      </section>

      <section>
        <h2>성향 지표</h2>
        <ul>
          <li>친화력 ${scoreLabel(breed.traits.friendliness)}</li>
          <li>활동량 ${scoreLabel(breed.traits.energy)}</li>
          <li>털 빠짐 ${scoreLabel(breed.traits.shedding)} (숫자가 클수록 많이 빠집니다)</li>
          <li>짖음·울음 ${scoreLabel(breed.traits.vocalization)}</li>
          <li>훈련 수월함 ${scoreLabel(breed.traits.trainability)}</li>
          <li>케어 난이도 ${scoreLabel(breed.traits.careDifficulty)} (숫자가 클수록 손이 많이 갑니다)</li>
        </ul>
      </section>

      <section>
        <h2>${esc(breed.nameKo)}를 키운다면 알아야 할 것</h2>
        ${ul(breed.keyFeatures)}
      </section>

      <section>
        <h2>${esc(breed.play.title)}</h2>
        <p>${esc(breed.play.description)}</p>
        <p><strong>권장 놀이 시간</strong> ${esc(breed.play.recommendedTime)}</p>
        <h3>잘 맞는 놀이</h3>${ul(breed.play.bestGames)}
        <h3>추천 장난감</h3>${ul(breed.play.recommendedToys)}
        <h3>놀아줄 때 지켜야 할 것</h3>${ul(breed.play.cautionRules)}
      </section>

      <section>
        <h2>주의할 건강 문제</h2>
        ${ul(breed.healthConcerns)}
      </section>

      ${healthHtml}

      <section>
        <h2>큐레이터 한마디</h2>
        <p>${esc(breed.curatorTip)}</p>
      </section>

      <p><small>이 글의 건강·행동 정보는 일반적인 참고용입니다. 실제 질환이나 공격성 문제는 수의사와 동물행동전문가의 진료가 필요합니다.</small></p>
    </article>
    ${relatedBreedsHtml(breed)}
  `;
}

function guideHtml(guide: PlayGuideItem): string {
  return `
    ${breadcrumbHtml({ kind: 'play', guide })}
    <article>
      <h1>${esc(guide.title)}</h1>
      <p><strong>${esc(guide.shortDesc)}</strong></p>
      <p>난이도 ${esc(guide.difficulty)} · 걸리는 시간 ${esc(guide.duration)} · 대상 ${
        guide.targetSpecies === 'both' ? '강아지와 고양이' : guide.targetSpecies === 'dog' ? '강아지' : '고양이'
      }</p>

      <section>
        <h2>왜 해야 할까요</h2>
        <p>${esc(guide.whyImportant)}</p>
      </section>

      <section>
        <h2>순서대로 따라 하기</h2>
        <ol>${guide.stepByStep.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
      </section>

      <section>
        <h2>반드시 지킬 황금 수칙</h2>
        ${ul(guide.goldenRules)}
      </section>

      <section>
        <h2>이건 하면 안 됩니다</h2>
        ${ul(guide.dangerWarnings)}
      </section>

      ${
        guide.commonMistakes?.length
          ? `<section><h2>보호자가 가장 많이 틀리는 지점</h2>${guide.commonMistakes
              .map(
                (m) =>
                  `<article><h3>${esc(m.mistake)}</h3><p>${esc(m.fix)}</p></article>`,
              )
              .join('')}</section>`
          : ''
      }

      ${
        guide.ageAdaptation?.length
          ? `<section><h2>나이에 따라 바꿔야 할 것</h2>${guide.ageAdaptation
              .map((a) => `<article><h3>${esc(a.stage)}</h3><p>${esc(a.guidance)}</p></article>`)
              .join('')}</section>`
          : ''
      }

      ${
        guide.signsItsWorking?.length
          ? `<section><h2>제대로 되고 있다는 신호</h2>${ul(guide.signsItsWorking)}</section>`
          : ''
      }

      <section>
        <h2>필요한 장난감</h2>
        ${ul(guide.recommendedToys)}
      </section>
    </article>
    <section>
      <h2>다른 놀이 가이드</h2>
      <ul>${PLAY_GUIDES_DATA.filter((g) => g.id !== guide.id)
        .map((g) => `<li><a href="${guidePath(g)}">${esc(g.title)}</a></li>`)
        .join('')}</ul>
    </section>
  `;
}

function blogPostCardHtml(post: BlogPost): string {
  return `<li><a href="${blogPath(post)}"><strong>${esc(post.title)}</strong></a> — ${esc(post.excerpt)} <span>(${esc(
    post.category,
  )} · ${esc(post.publishedAt)})</span></li>`;
}

function blogIndexHtml(): string {
  return `
    ${breadcrumbHtml({ kind: 'blogIndex' })}
    <h1>펫피디아 블로그</h1>
    <p>사료 성분표 읽는 법부터 치석 관리, 알러지 간식, 노년기 케어까지. 검색으로 자주 묻는 반려동물 궁금증을 근거 있게 정리했습니다.</p>
    <ul>
      ${BLOG_POSTS.slice()
        .sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1))
        .map(blogPostCardHtml)
        .join('')}
    </ul>
    <p><a href="/dog">강아지 견종 백과</a> · <a href="/cat">고양이 묘종 백과</a> · <a href="/play">놀이 가이드</a></p>
  `;
}

function blogPostHtml(post: BlogPost): string {
  const relatedBreeds = (post.relatedBreedIds ?? [])
    .map((id) => BREEDS_DATA.find((b) => b.id === id))
    .filter((b): b is Breed => Boolean(b));
  const relatedPosts = (post.relatedPostIds ?? [])
    .map((id) => BLOG_POSTS.find((p) => p.id === id))
    .filter((p): p is BlogPost => Boolean(p));

  const sectionsHtml = post.sections
    .map(
      (s) => `
      <section>
        <h2>${esc(s.heading)}</h2>
        ${(s.paragraphs ?? []).map((t) => `<p>${esc(t)}</p>`).join('')}
        ${ul(s.list ?? [])}
      </section>`,
    )
    .join('');

  const relatedHtml =
    relatedBreeds.length || relatedPosts.length
      ? `<section>
          <h2>함께 보면 좋은 글</h2>
          <ul>
            ${relatedBreeds.map((b) => `<li><a href="${breedPath(b)}">${esc(b.nameKo)} 품종 정보 보기</a></li>`).join('')}
            ${relatedPosts.map((p) => `<li><a href="${blogPath(p)}">${esc(p.title)}</a></li>`).join('')}
          </ul>
        </section>`
      : '';

  const sourcesHtml = post.sources.length
    ? `<section>
        <h2>참고 자료</h2>
        <ul>${post.sources
          .map((s) => `<li><a href="${esc(s.href)}" rel="nofollow noopener" target="_blank">${esc(s.label)}</a></li>`)
          .join('')}</ul>
      </section>`
    : '';

  return `
    ${breadcrumbHtml({ kind: 'blogPost', post })}
    <article>
      <p><span>${esc(post.category)}</span> · <time datetime="${esc(post.publishedAt)}">${esc(
        post.publishedAt,
      )}</time> · ${esc(String(post.readingMinutes))}분 읽기</p>
      <h1>${esc(post.title)}</h1>
      <p><strong>${esc(post.excerpt)}</strong></p>
      ${sectionsHtml}
      ${relatedHtml}
      ${sourcesHtml}
      <p><small>본 글은 정보 제공 목적이며 수의학적 진단·치료를 대체하지 않습니다. 증상이 있다면 반드시 수의사의 진료를 받으세요.</small></p>
    </article>
    <section>
      <h2>다른 블로그 글</h2>
      <ul>${BLOG_POSTS.filter((p) => p.id !== post.id).map(blogPostCardHtml).join('')}</ul>
    </section>
  `;
}

function introHtml(intro: SectionIntro): string {
  const checklist = intro.checklist?.length
    ? `<ul>${intro.checklist
        .map((c) => `<li><strong>${esc(c.title)}</strong> — ${esc(c.detail)}</li>`)
        .join('')}</ul>`
    : '';
  return `<section><h2>${esc(intro.heading)}</h2>${intro.paragraphs
    .map((t) => `<p>${esc(t)}</p>`)
    .join('')}${checklist}</section>`;
}

function speciesHtml(species: 'dog' | 'cat'): string {
  const list = BREEDS_DATA.filter((b) => b.species === species);
  const heading = species === 'dog' ? '강아지 견종 백과' : '고양이 묘종 백과';
  const speciesKo = species === 'dog' ? '견종' : '묘종';
  return `
    ${breadcrumbHtml({ kind: 'species', species })}
    <h1>${heading} — 대표 ${speciesKo} ${list.length}종</h1>
    <p>각 ${speciesKo}의 성격과 활동량, 털 빠짐 정도, 자주 나타나는 유전병, 그리고 그 ${speciesKo}에게 맞는 놀이법을 정리했습니다. 이름을 눌러 자세히 보세요.</p>
    ${introHtml(species === 'dog' ? DOG_INTRO : CAT_INTRO)}
    <ul>
      ${list
        .map(
          (b) =>
            `<li><a href="${breedPath(b)}"><strong>${esc(b.nameKo)}</strong></a> — ${esc(b.tagline)} (${esc(
              b.size,
            )}, 털 빠짐 ${scoreLabel(b.traits.shedding)}, ${b.apartmentFriendly ? '아파트 적합' : '넓은 공간 권장'})</li>`,
        )
        .join('')}
    </ul>
    <p><a href="/${species === 'dog' ? 'cat' : 'dog'}">${
      species === 'dog' ? '고양이 묘종 백과 보기' : '강아지 견종 백과 보기'
    }</a> · <a href="/play">놀이 가이드 보기</a></p>
  `;
}

function playIndexHtml(): string {
  return `
    ${breadcrumbHtml({ kind: 'playIndex' })}
    <h1>반려동물 놀이 가이드</h1>
    ${introHtml(PLAY_INTRO)}
    <h2>놀이 가이드 ${PLAY_GUIDES_DATA.length}가지</h2>
    <ul>
      ${PLAY_GUIDES_DATA.map(
        (g) =>
          `<li><a href="${guidePath(g)}"><strong>${esc(g.title)}</strong></a> — ${esc(g.shortDesc)} (난이도 ${esc(
            g.difficulty,
          )}, ${esc(g.duration)})</li>`,
      ).join('')}
    </ul>
    <p><a href="/dog">강아지 견종 백과</a> · <a href="/cat">고양이 묘종 백과</a></p>
  `;
}

function homeHtml(): string {
  const dogs = BREEDS_DATA.filter((b) => b.species === 'dog');
  const cats = BREEDS_DATA.filter((b) => b.species === 'cat');
  return `
    <h1>강아지·고양이 품종 백과와 맞춤 놀아주는 법</h1>
    <p>인기 견종과 묘종의 성격, 털 빠짐, 유전병 특징부터 스트레스와 문제 행동을 예방하는 터그놀이, 노즈워크, 사냥놀이 4단계까지 정리했습니다.</p>
    <section>
      <h2>강아지 견종 ${dogs.length}종</h2>
      <ul>${dogs.map((b) => `<li><a href="${breedPath(b)}">${esc(b.nameKo)} — ${esc(b.tagline)}</a></li>`).join('')}</ul>
      <p><a href="/dog">강아지 견종 백과 전체 보기</a></p>
    </section>
    <section>
      <h2>고양이 묘종 ${cats.length}종</h2>
      <ul>${cats.map((b) => `<li><a href="${breedPath(b)}">${esc(b.nameKo)} — ${esc(b.tagline)}</a></li>`).join('')}</ul>
      <p><a href="/cat">고양이 묘종 백과 전체 보기</a></p>
    </section>
    <section>
      <h2>놀이 가이드</h2>
      <ul>${PLAY_GUIDES_DATA.map((g) => `<li><a href="${guidePath(g)}">${esc(g.title)}</a></li>`).join('')}</ul>
      <p><a href="/play">놀이 가이드 전체 보기</a></p>
    </section>
    <section>
      <h2>블로그 — 사료·건강·위생 가이드</h2>
      <ul>${BLOG_POSTS.map(blogPostCardHtml).join('')}</ul>
      <p><a href="/blog">블로그 전체 보기</a></p>
    </section>
    <p><a href="/quiz">30초 맞춤 놀이 진단</a> · <a href="/faq">자주 묻는 질문</a> · <a href="/about">사이트 소개</a></p>
  `;
}

function simplePageHtml(route: Route): string {
  if (route.kind === 'quiz') {
    return `
      ${breadcrumbHtml(route)}
      <h1>30초 맞춤 놀이 진단</h1>
      ${introHtml(QUIZ_INTRO)}
      <p><a href="/play">놀이 가이드 먼저 읽기</a> · <a href="/dog">강아지 견종 백과</a> · <a href="/cat">고양이 묘종 백과</a></p>
    `;
  }
  if (route.kind === 'faq') {
    return `
      ${breadcrumbHtml(route)}
      <h1>반려동물 자주 묻는 질문</h1>
      <p>놀이와 품종 선택에서 가장 많이 받는 질문을 모았습니다. 더 자세한 절차는 <a href="/play">놀이 가이드</a>와 각 품종 페이지에서 다룹니다.</p>
      ${FAQS.map((f) => `<section><h2>${esc(f.question)}</h2><p>${esc(f.answer)}</p></section>`).join('')}
      <p><a href="/dog">강아지 견종 백과</a> · <a href="/cat">고양이 묘종 백과</a> · <a href="/play">놀이 가이드</a></p>
    `;
  }
  return '';
}

function fillLinks(text: string, links?: PageBlock['links']): string {
  let out = esc(text);
  if (!links) return out;
  for (const [key, link] of Object.entries(links)) {
    const rel = link.external ? ' rel="nofollow noopener" target="_blank"' : '';
    out = out.replace(`{{${key}}}`, `<a href="${esc(link.href)}"${rel}>${esc(link.label)}</a>`);
  }
  return out;
}

function staticPageHtml(page: StaticPage, route: Route): string {
  const blocks = page.blocks
    .map((block) => {
      switch (block.type) {
        case 'h2':
          return `<h2>${esc(block.text ?? '')}</h2>`;
        case 'h3':
          return `<h3>${esc(block.text ?? '')}</h3>`;
        case 'ul':
          return `<ul>${(block.items ?? []).map((i) => `<li>${fillLinks(i, block.links)}</li>`).join('')}</ul>`;
        default:
          return `<p>${fillLinks(block.text ?? '', block.links)}</p>`;
      }
    })
    .join('');
  return `
    ${breadcrumbHtml(route)}
    <article>
      <h1>${esc(page.title)}</h1>
      <p>${esc(page.lead)}</p>
      ${blocks}
    </article>
  `;
}

function notFoundHtml(): string {
  return `
    <h1>페이지를 찾을 수 없습니다</h1>
    <p>요청하신 주소의 페이지가 없습니다. 아래에서 다시 찾아보세요.</p>
    <ul>
      <li><a href="/">홈</a></li>
      <li><a href="/dog">강아지 견종 백과</a></li>
      <li><a href="/cat">고양이 묘종 백과</a></li>
      <li><a href="/play">놀이 가이드</a></li>
      <li><a href="/blog">블로그</a></li>
    </ul>
  `;
}

/** 모든 페이지 하단에 붙는 사이트 전역 링크. 크롤러의 내부 순회 경로가 된다. */
function globalFooterHtml(): string {
  return `
    <footer>
      <nav aria-label="사이트 메뉴">
        <a href="/">홈</a>
        <a href="/dog">강아지 견종 백과</a>
        <a href="/cat">고양이 묘종 백과</a>
        <a href="/play">놀이 가이드</a>
        <a href="/blog">블로그</a>
        <a href="/quiz">맞춤 놀이 진단</a>
        <a href="/faq">자주 묻는 질문</a>
        <a href="/about">사이트 소개</a>
        <a href="/privacy">개인정보처리방침</a>
        <a href="/contact">문의하기</a>
      </nav>
      <p>본 사이트의 건강 및 행동 정보는 일반적인 참고용이며 수의사의 진료를 대신하지 않습니다.</p>
      <p>일부 링크는 제휴 링크이며, 구매 시 사이트가 수수료를 받을 수 있습니다. 자세한 내용은 <a href="/privacy">개인정보처리방침</a>을 확인해 주세요.</p>
      <p>© ${new Date().getFullYear()} 펫피디아 (PetPedia)</p>
    </footer>
  `;
}

export function renderRouteBody(route: Route): string {
  let main = '';
  switch (route.kind) {
    case 'breed':
      main = breedHtml(route.breed);
      break;
    case 'play':
      main = guideHtml(route.guide);
      break;
    case 'species':
      main = speciesHtml(route.species);
      break;
    case 'playIndex':
      main = playIndexHtml();
      break;
    case 'blogIndex':
      main = blogIndexHtml();
      break;
    case 'blogPost':
      main = blogPostHtml(route.post);
      break;
    case 'quiz':
    case 'faq':
      main = simplePageHtml(route);
      break;
    case 'about':
      main = staticPageHtml(ABOUT_PAGE, route);
      break;
    case 'privacy':
      main = staticPageHtml(PRIVACY_PAGE, route);
      break;
    case 'contact':
      main = staticPageHtml(CONTACT_PAGE, route);
      break;
    case 'notFound':
      main = notFoundHtml();
      break;
    case 'home':
    default:
      main = homeHtml();
  }
  return `<main>${main}</main>${globalFooterHtml()}`;
}

export function buildSitemap(paths: { path: string; priority: string; changefreq: string }[], lastmod: string): string {
  const urls = paths
    .map(
      (p) => `  <url>
    <loc>${SITE_URL}${p.path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`,
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}
