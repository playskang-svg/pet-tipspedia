import { BREEDS_DATA } from '../data/breedsData';
import { PLAY_GUIDES_DATA } from '../data/playGuidesData';
import { BLOG_POSTS } from '../data/blogData';
import { Breed, PlayGuideItem, BlogPost } from '../types';

export const SITE_URL = 'https://pet.tipspedia.kr';
export const SITE_NAME = '펫피디아 (PetPedia)';

export type Route =
  | { kind: 'home' }
  | { kind: 'species'; species: 'dog' | 'cat' }
  | { kind: 'breed'; breed: Breed }
  | { kind: 'playIndex' }
  | { kind: 'play'; guide: PlayGuideItem }
  | { kind: 'blogIndex' }
  | { kind: 'blogPost'; post: BlogPost }
  | { kind: 'quiz' }
  | { kind: 'faq' }
  | { kind: 'about' }
  | { kind: 'privacy' }
  | { kind: 'contact' }
  | { kind: 'notFound' };

/** 'dog-maltese' → 'maltese'. URL에는 종(species)이 이미 경로에 있어 접두사를 뺀다. */
export const breedSlug = (breed: Breed) => breed.id.replace(/^(dog|cat)-/, '');

/** 'guide-dog-tug' → 'dog-tug' */
export const guideSlug = (guide: PlayGuideItem) => guide.id.replace(/^guide-/, '');

export const breedPath = (breed: Breed) => `/${breed.species}/${breedSlug(breed)}`;
export const guidePath = (guide: PlayGuideItem) => `/play/${guideSlug(guide)}`;
export const blogPath = (post: BlogPost) => `/blog/${post.id}`;

export function parseRoute(pathname: string): Route {
  const segments = pathname.replace(/\/+$/, '').split('/').filter(Boolean);

  if (segments.length === 0) return { kind: 'home' };

  const [first, second] = segments;

  if (segments.length === 1) {
    if (first === 'dog' || first === 'cat') return { kind: 'species', species: first };
    if (first === 'play') return { kind: 'playIndex' };
    if (first === 'blog') return { kind: 'blogIndex' };
    if (first === 'quiz') return { kind: 'quiz' };
    if (first === 'faq') return { kind: 'faq' };
    if (first === 'about') return { kind: 'about' };
    if (first === 'privacy') return { kind: 'privacy' };
    if (first === 'contact') return { kind: 'contact' };
    return { kind: 'notFound' };
  }

  if (segments.length === 2) {
    if (first === 'dog' || first === 'cat') {
      const breed = BREEDS_DATA.find((b) => b.species === first && breedSlug(b) === second);
      return breed ? { kind: 'breed', breed } : { kind: 'notFound' };
    }
    if (first === 'play') {
      const guide = PLAY_GUIDES_DATA.find((g) => guideSlug(g) === second);
      return guide ? { kind: 'play', guide } : { kind: 'notFound' };
    }
    if (first === 'blog') {
      const post = BLOG_POSTS.find((p) => p.id === second);
      return post ? { kind: 'blogPost', post } : { kind: 'notFound' };
    }
  }

  return { kind: 'notFound' };
}

/** sitemap과 내부링크가 함께 쓰는 정본 URL 목록. */
export function allPaths(): { path: string; priority: string; changefreq: string }[] {
  return [
    { path: '/', priority: '1.0', changefreq: 'weekly' },
    { path: '/dog', priority: '0.9', changefreq: 'weekly' },
    { path: '/cat', priority: '0.9', changefreq: 'weekly' },
    { path: '/play', priority: '0.9', changefreq: 'weekly' },
    { path: '/blog', priority: '0.9', changefreq: 'daily' },
    ...BREEDS_DATA.map((b) => ({ path: breedPath(b), priority: '0.8', changefreq: 'monthly' })),
    ...PLAY_GUIDES_DATA.map((g) => ({ path: guidePath(g), priority: '0.8', changefreq: 'monthly' })),
    ...BLOG_POSTS.map((p) => ({ path: blogPath(p), priority: '0.7', changefreq: 'monthly' })),
    { path: '/quiz', priority: '0.6', changefreq: 'monthly' },
    { path: '/faq', priority: '0.6', changefreq: 'monthly' },
    { path: '/about', priority: '0.4', changefreq: 'yearly' },
    { path: '/privacy', priority: '0.3', changefreq: 'yearly' },
    { path: '/contact', priority: '0.3', changefreq: 'yearly' },
  ];
}
