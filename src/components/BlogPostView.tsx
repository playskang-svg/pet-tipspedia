import React from 'react';
import { BlogPost } from '../types';
import { BREEDS_DATA } from '../data/breedsData';
import { BLOG_POSTS } from '../data/blogData';
import { blogPath, breedPath } from '../lib/routes';
import { linkProps } from '../lib/navigation';
import { Calendar, Clock, ExternalLink, PawPrint, ArrowRight } from 'lucide-react';

interface BlogPostViewProps {
  post: BlogPost;
}

/** /blog/:id — 글 하나를 하나의 페이지로 보여준다. 검색엔진은 이 URL을 그 글의 정본으로 색인한다. */
export const BlogPostView: React.FC<BlogPostViewProps> = ({ post }) => {
  const relatedBreeds = (post.relatedBreedIds ?? [])
    .map((id) => BREEDS_DATA.find((b) => b.id === id))
    .filter((b): b is (typeof BREEDS_DATA)[number] => Boolean(b));
  const relatedPosts = (post.relatedPostIds ?? [])
    .map((id) => BLOG_POSTS.find((p) => p.id === id))
    .filter((p): p is BlogPost => Boolean(p));
  const otherPosts = BLOG_POSTS.filter((p) => p.id !== post.id);

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <article className="bg-white border border-stone-200 rounded-3xl p-6 sm:p-10">
        <div className="flex flex-wrap items-center gap-3 mb-4 text-xs font-semibold text-stone-500">
          <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 font-bold">{post.category}</span>
          <span className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" /> {post.publishedAt}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" /> {post.readingMinutes}분 읽기
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-black text-stone-900 tracking-tight leading-tight mb-4">
          {post.title}
        </h1>
        <p className="text-sm sm:text-base text-stone-700 leading-relaxed font-medium mb-8 pb-6 border-b border-stone-100">
          {post.excerpt}
        </p>

        <div className="space-y-7">
          {post.sections.map((section, idx) => (
            <section key={idx}>
              <h2 className="text-base sm:text-lg font-bold text-stone-900 mb-2.5">{section.heading}</h2>
              <div className="space-y-3">
                {section.paragraphs?.map((p, i) => (
                  <p key={i} className="text-sm text-stone-700 leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>
              {section.list?.length ? (
                <ul className="space-y-2 mt-3">
                  {section.list.map((item, i) => (
                    <li key={i} className="flex gap-2 text-sm text-stone-700 leading-relaxed">
                      <span className="text-amber-500 shrink-0">·</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>

        {(relatedBreeds.length > 0 || relatedPosts.length > 0) && (
          <div className="mt-8 pt-6 border-t border-stone-100">
            <h3 className="text-sm font-bold text-stone-900 mb-3">함께 보면 좋은 글</h3>
            <div className="flex flex-wrap gap-2">
              {relatedBreeds.map((b) => (
                <a
                  key={b.id}
                  {...linkProps(breedPath(b))}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold hover:bg-amber-100 transition-colors"
                >
                  <PawPrint className="w-3.5 h-3.5" /> {b.nameKo} 품종 정보
                </a>
              ))}
              {relatedPosts.map((p) => (
                <a
                  key={p.id}
                  {...linkProps(blogPath(p))}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-100 border border-stone-200 text-stone-800 text-xs font-bold hover:bg-stone-200 transition-colors"
                >
                  {p.title} <ArrowRight className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>
        )}

        {post.sources.length > 0 && (
          <div className="mt-6 pt-6 border-t border-stone-100">
            <h3 className="text-sm font-bold text-stone-900 mb-3">참고 자료</h3>
            <ul className="space-y-1.5">
              {post.sources.map((s) => (
                <li key={s.href}>
                  <a
                    href={s.href}
                    rel="nofollow noopener"
                    target="_blank"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500 hover:text-amber-700 transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" /> {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        <p className="mt-6 pt-6 border-t border-stone-100 text-[11px] text-stone-400 leading-relaxed">
          본 글은 정보 제공 목적이며 수의학적 진단·치료를 대체하지 않습니다. 증상이 있다면 반드시 수의사의 진료를 받으세요.
        </p>
      </article>

      {otherPosts.length > 0 && (
        <div className="bg-white border border-stone-200 rounded-3xl p-5 sm:p-6">
          <h3 className="text-sm font-bold text-stone-900 mb-3">다른 블로그 글</h3>
          <ul className="space-y-2">
            {otherPosts.map((p) => (
              <li key={p.id}>
                <a
                  {...linkProps(blogPath(p))}
                  className="text-sm font-semibold text-stone-700 hover:text-amber-700 transition-colors"
                >
                  {p.title}
                </a>
              </li>
            ))}
          </ul>
          <a
            {...linkProps('/blog')}
            className="inline-flex items-center gap-1 mt-4 text-xs font-bold text-amber-700 hover:text-amber-800"
          >
            블로그 전체 목록 보기 <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      )}
    </div>
  );
};
