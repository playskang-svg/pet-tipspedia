import React from 'react';
import { Lightbulb } from 'lucide-react';
import { SectionIntro } from '../data/sectionIntros';

export const SectionIntroBlock: React.FC<{ intro: SectionIntro }> = ({ intro }) => (
  <section className="bg-white border border-stone-200 rounded-3xl p-5 sm:p-7">
    <h2 className="text-base sm:text-xl font-black text-stone-900 tracking-tight mb-3 flex items-start gap-2">
      <Lightbulb className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
      <span>{intro.heading}</span>
    </h2>

    <div className="space-y-2.5 mb-5">
      {intro.paragraphs.map((text, i) => (
        <p key={i} className="text-xs sm:text-sm text-stone-600 leading-relaxed">
          {text}
        </p>
      ))}
    </div>

    {intro.checklist?.length ? (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {intro.checklist.map((item, i) => (
          <div key={i} className="bg-stone-50 border border-stone-150 rounded-2xl p-3.5">
            <h3 className="text-xs sm:text-sm font-bold text-stone-900 mb-1">{item.title}</h3>
            <p className="text-[11px] sm:text-xs text-stone-600 leading-relaxed">{item.detail}</p>
          </div>
        ))}
      </div>
    ) : null}
  </section>
);
