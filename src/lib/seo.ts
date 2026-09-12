import { Route, SITE_NAME, SITE_URL, breedPath, guidePath, blogPath } from './routes';
import { Breed } from '../types';
import { FAQS } from '../data/faqData';
import { BLOG_POSTS } from '../data/blogData';

export interface PageSeo {
  title: string;
  description: string;
  canonical: string;
  /** 페이지 성격에 맞는 추가 JSON-LD. 홈의 WebSite/FAQPage 그래프에 더해진다. */
  jsonLd?: unknown;
}

const speciesKo = (breed: Breed) => (breed.species === 'dog' ? '견종' : '묘종');

export function seoFor(route: Route, pathname: string): PageSeo {
  const canonical = `${SITE_URL}${pathname === '/' ? '/' : pathname.replace(/\/+$/, '')}`;

  switch (route.kind) {
    case 'breed': {
      const b = route.breed;
      return {
        title: `${b.nameKo} ${speciesKo(b)} 특징 총정리 — 성격·털 빠짐·유전병·놀이법 | 펫피디아`,
        description: `${b.nameKo}(${b.nameEn})의 성격과 활동량, 털 빠짐 정도, 주의할 유전병, 그리고 ${b.play.title}까지. ${b.tagline}`,
        canonical,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: `${b.nameKo} ${speciesKo(b)} 특징 총정리`,
          description: b.summary,
          image: b.imageUrl,
          inLanguage: 'ko-KR',
          mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
          publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
          about: {
            '@type': 'Thing',
            name: b.nameKo,
            alternateName: b.nameEn,
            description: b.tagline,
          },
        },
      };
    }

    case 'play': {
      const g = route.guide;
      return {
        title: `${g.title} | 펫피디아`,
        description: g.shortDesc,
        canonical,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'HowTo',
          name: g.title,
          description: g.shortDesc,
          totalTime: g.duration,
          inLanguage: 'ko-KR',
          step: g.stepByStep.map((s, i) => ({
            '@type': 'HowToStep',
            position: i + 1,
            text: s,
          })),
          supply: g.recommendedToys.map((t) => ({ '@type': 'HowToSupply', name: t })),
        },
      };
    }

    case 'blogPost': {
      const p = route.post;
      return {
        title: `${p.title} | 펫피디아 블로그`,
        description: p.excerpt,
        canonical,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: p.title,
          description: p.excerpt,
          datePublished: p.publishedAt,
          dateModified: p.publishedAt,
          inLanguage: 'ko-KR',
          mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
          publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
          author: { '@type': 'Organization', name: SITE_NAME },
          keywords: p.keyword,
        },
      };
    }

    case 'blogIndex':
      return {
        title: '펫피디아 블로그 — 사료·건강·위생 실전 가이드',
        description:
          '사료 성분표 읽는 법부터 치석 관리, 알러지 간식, 노년기 케어까지. 검색으로 자주 묻는 반려동물 궁금증을 근거 있게 정리한 글 모음입니다.',
        canonical,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'Blog',
          name: '펫피디아 블로그',
          url: canonical,
          inLanguage: 'ko-KR',
          blogPost: BLOG_POSTS.map((p) => ({
            '@type': 'BlogPosting',
            headline: p.title,
            url: `${SITE_URL}${blogPath(p)}`,
            datePublished: p.publishedAt,
          })),
        },
      };

    case 'species':
      return route.species === 'dog'
        ? {
            title: '강아지 견종 백과 — 인기 견종 12종 성격·털 빠짐·유전병 비교 | 펫피디아',
            description:
              '말티즈, 푸들, 포메라니안, 비숑 프리제, 골든 리트리버, 웰시 코기, 시바견 등 인기 견종 12종의 성격과 활동량, 털 빠짐, 유전병, 아파트 적합도를 한자리에서 비교합니다.',
            canonical,
          }
        : {
            title: '고양이 묘종 백과 — 대표 묘종 12종 성격·털 빠짐·유전병 비교 | 펫피디아',
            description:
              '코리안 숏헤어, 러시안 블루, 랙돌, 브리티시 숏헤어, 페르시안, 샴 등 대표 묘종 12종의 성격과 활동량, 털 빠짐, 유전병, 초보자 적합도를 한자리에서 비교합니다.',
            canonical,
          };

    case 'playIndex':
      return {
        title: '반려동물 놀이 가이드 — 터그놀이·노즈워크·사냥놀이 프로토콜 | 펫피디아',
        description:
          '터그놀이, 노즈워크, 고양이 사냥놀이 4단계, 레이저 포인터 안전 수칙, 생애주기별 맞춤 놀이까지. 행동학 근거로 정리한 놀아주는 법 5종입니다.',
        canonical,
      };

    case 'quiz':
      return {
        title: '30초 맞춤 놀이 진단 — 우리 아이에게 맞는 놀이 찾기 | 펫피디아',
        description:
          '반려동물의 종, 나이, 활동량, 성격 몇 가지만 고르면 지금 바로 해볼 수 있는 맞춤 놀이와 장난감을 추천합니다.',
        canonical,
      };

    case 'faq':
      return {
        title: '반려동물 자주 묻는 질문 — 터그놀이·레이저·털 빠짐 | 펫피디아',
        description:
          '터그놀이가 공격성을 유발하는지, 레이저 포인터만 쓰면 왜 안 되는지, 아파트에서 키우기 좋은 품종은 무엇인지 등 자주 묻는 질문에 답합니다.',
        canonical,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          inLanguage: 'ko-KR',
          mainEntity: FAQS.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: { '@type': 'Answer', text: f.answer },
          })),
        },
      };

    case 'about':
      return {
        title: '펫피디아 소개 — 사이트 운영 원칙과 정보 기준 | 펫피디아',
        description:
          '펫피디아가 품종 정보와 놀이 가이드를 어떤 기준으로 정리하는지, 어떤 한계를 두는지, 누가 만드는지 밝힙니다.',
        canonical,
      };

    case 'privacy':
      return {
        title: '개인정보처리방침 | 펫피디아',
        description:
          '펫피디아가 수집하는 정보, 광고 쿠키 사용, 제휴 링크 고지, 이용자의 선택권을 안내합니다.',
        canonical,
      };

    case 'contact':
      return {
        title: '문의하기 — 제보·정정 요청·제휴 | 펫피디아',
        description: '내용 정정 요청, 오류 제보, 제휴 및 광고 문의를 받는 창구입니다.',
        canonical,
      };

    case 'notFound':
      return {
        title: '페이지를 찾을 수 없습니다 | 펫피디아',
        description: '요청하신 주소의 페이지가 없습니다. 품종 백과와 놀이 가이드에서 다시 찾아보세요.',
        canonical: `${SITE_URL}/`,
      };

    case 'home':
    default:
      return {
        title: '펫피디아 - 강아지·고양이 품종 백과 & 맞춤 놀이 가이드',
        description:
          '강아지 견종과 고양이 묘종별 성격, 털 빠짐, 건강 특징부터 스트레스를 해소하는 올바른 놀아주는 법까지 총망라한 반응형 반려동물 백과사전입니다.',
        canonical: `${SITE_URL}/`,
      };
  }
}

/** 현재 페이지 위치를 알려주는 빵부스러기. 검색결과 경로 표시에도 쓰인다. */
export function breadcrumbFor(route: Route): { name: string; path: string }[] {
  const home = { name: '홈', path: '/' };
  switch (route.kind) {
    case 'breed':
      return [
        home,
        {
          name: route.breed.species === 'dog' ? '강아지 견종 백과' : '고양이 묘종 백과',
          path: `/${route.breed.species}`,
        },
        { name: route.breed.nameKo, path: breedPath(route.breed) },
      ];
    case 'play':
      return [home, { name: '놀이 가이드', path: '/play' }, { name: route.guide.title, path: guidePath(route.guide) }];
    case 'species':
      return [home, { name: route.species === 'dog' ? '강아지 견종 백과' : '고양이 묘종 백과', path: `/${route.species}` }];
    case 'playIndex':
      return [home, { name: '놀이 가이드', path: '/play' }];
    case 'blogPost':
      return [home, { name: '블로그', path: '/blog' }, { name: route.post.title, path: blogPath(route.post) }];
    case 'blogIndex':
      return [home, { name: '블로그', path: '/blog' }];
    case 'quiz':
      return [home, { name: '맞춤 놀이 진단', path: '/quiz' }];
    case 'faq':
      return [home, { name: '자주 묻는 질문', path: '/faq' }];
    case 'about':
      return [home, { name: '사이트 소개', path: '/about' }];
    case 'privacy':
      return [home, { name: '개인정보처리방침', path: '/privacy' }];
    case 'contact':
      return [home, { name: '문의하기', path: '/contact' }];
    default:
      return [home];
  }
}

export function breadcrumbJsonLd(route: Route) {
  const items = breadcrumbFor(route);
  if (items.length < 2) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === '/' ? '/' : item.path}`,
    })),
  };
}
