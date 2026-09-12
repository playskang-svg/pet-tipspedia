import React from 'react';
import { BLOG_POSTS } from '../data/blogData';
import { blogPath } from '../lib/routes';
import { linkProps } from '../lib/navigation';
import { Newspaper, Calendar, Clock, ArrowRight } from 'lucide-react';

const CATEGORY_STYLE: Record<string, string> = {
  '사료·영양': 'bg-amber-100 text-amber-900',
  '위생·미용': 'bg-sky-100 text-sky-900',
  '건강 관리': 'bg-rose-100 text-rose-900',
  '품종 상식': 'bg-emerald-100 text-emerald-900',
};

/** /blog — 발행일 최신순 카드 목록. 클릭하면 해당 글의 개별 URL(/blog/:id)로 이동한다. */
export const BlogIndexView: React.FC = () => {
  const posts = React.useMemo(
    () => [...BLOG_POSTS].sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1)),
    [],
  );

  return (
    <div className="max-w-5xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-8">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-900 mb-2">
          <Newspaper className="w-3.5 h-3.5 text-amber-600" />
          검증된 근거로 정리한 실전 가이드
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-stone-900 tracking-tight mb-3">펫피디아 블로그</h1>
        <p className="text-sm text-stone-600 leading-relaxed">
          사료 성분표 읽는 법부터 치석 관리, 알러지 간식, 노년기 케어까지. 검색으로 자주 묻는 반려동물 궁금증을 근거 있게 정리했습니다.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {posts.map((post) => (
          <a
            key={post.id}
            id={`blog-card-${post.id}`}
            {...linkProps(blogPath(post))}
            className="group block bg-white rounded-3xl border border-stone-200/90 p-5 sm:p-6 shadow-2xs hover:shadow-md hover:border-amber-300 transition-all"
          >
            <div className="flex items-center gap-2 mb-3">
              <span
                className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${
                  CATEGORY_STYLE[post.category] ?? 'bg-stone-100 text-stone-700'
                }`}
              >
                {post.category}
              </span>
              <span className="text-[11px] text-stone-400 font-medium flex items-center gap-1">
                <Calendar className="w-3 h-3" /> {post.publishedAt}
              </span>
            </div>

            <h2 className="text-base sm:text-lg font-black text-stone-900 leading-snug mb-2 group-hover:text-amber-700 transition-colors">
              {post.title}
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed line-clamp-3 mb-4">{post.excerpt}</p>

            <div className="flex items-center justify-between text-xs font-semibold text-stone-500">
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> {post.readingMinutes}분 읽기
              </span>
              <span className="flex items-center gap-1 text-amber-700 group-hover:gap-1.5 transition-all">
                읽어보기 <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};
