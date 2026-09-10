import React from 'react';
import { PageBlock, StaticPage } from '../data/staticPages';
import { linkProps } from '../lib/navigation';

/** {{key}} 자리를 링크로 바꿔 텍스트 조각과 앵커가 섞인 노드 배열을 만든다. */
function withLinks(text: string, links?: PageBlock['links']): React.ReactNode {
  if (!links) return text;

  const pattern = new RegExp(`{{(${Object.keys(links).join('|')})}}`, 'g');
  const nodes: React.ReactNode[] = [];
  let cursor = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > cursor) nodes.push(text.slice(cursor, match.index));
    const link = links[match[1]];
    if (link.external || link.href.startsWith('mailto:')) {
      nodes.push(
        <a
          key={`${match[1]}-${match.index}`}
          href={link.href}
          rel="nofollow noopener"
          target={link.href.startsWith('mailto:') ? undefined : '_blank'}
          className="text-orange-600 font-semibold hover:underline"
        >
          {link.label}
        </a>,
      );
    } else {
      nodes.push(
        <a
          key={`${match[1]}-${match.index}`}
          {...linkProps(link.href)}
          className="text-orange-600 font-semibold hover:underline"
        >
          {link.label}
        </a>,
      );
    }
    cursor = match.index + match[0].length;
  }

  if (cursor < text.length) nodes.push(text.slice(cursor));
  return nodes;
}

export const StaticPageView: React.FC<{ page: StaticPage }> = ({ page }) => (
  <article className="bg-white border border-stone-200 rounded-3xl p-6 sm:p-10 max-w-3xl mx-auto">
    <h1 className="text-2xl sm:text-3xl font-black text-stone-900 tracking-tight mb-4">{page.title}</h1>
    <p className="text-sm text-stone-600 leading-relaxed mb-8">{page.lead}</p>

    <div className="space-y-5">
      {page.blocks.map((block, idx) => {
        if (block.type === 'h2') {
          return (
            <h2 key={idx} className="text-base sm:text-lg font-bold text-stone-900 pt-3 border-t border-stone-100">
              {block.text}
            </h2>
          );
        }
        if (block.type === 'h3') {
          return (
            <h3 key={idx} className="text-sm font-bold text-stone-800">
              {block.text}
            </h3>
          );
        }
        if (block.type === 'ul') {
          return (
            <ul key={idx} className="space-y-2 text-sm text-stone-700 leading-relaxed">
              {(block.items ?? []).map((item, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-orange-500 shrink-0">·</span>
                  <span>{withLinks(item, block.links)}</span>
                </li>
              ))}
            </ul>
          );
        }
        return (
          <p key={idx} className="text-sm text-stone-700 leading-relaxed">
            {withLinks(block.text ?? '', block.links)}
          </p>
        );
      })}
    </div>
  </article>
);
