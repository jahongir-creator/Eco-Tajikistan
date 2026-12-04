import { Check } from 'lucide-react';
import React, { useMemo, useState } from 'react';
import { ECO_TIPS } from '../data/tips';
import { UIStrings } from '../data/translations';
import { Language, TipCategory, TipFilter } from '../data/types';
import { EcoIcon } from './EcoIcon';

interface TipsViewProps {
  lang: Language;
  strings: UIStrings['tips'];
  completedTipIds: string[];
  totalPoints: number;
  onToggleTip: (tipId: string) => void;
}

const FILTER_ORDER: TipFilter[] = ['all', 'water', 'electricity', 'waste', 'air', 'trees'];

function getCategoryStyle(category: TipCategory): { bg: string; text: string } {
  switch (category) {
    case 'water':
      return { bg: 'bg-[#E3F1F6]', text: 'text-[#1C7C9C]' };
    case 'electricity':
      return { bg: 'bg-[#F5EBD6]', text: 'text-[#9A6011]' };
    case 'waste':
      return { bg: 'bg-[#EAECE2]', text: 'text-[#4B5D32]' };
    case 'air':
      return { bg: 'bg-[#E7EFF4]', text: 'text-[#2F627A]' };
    case 'trees':
      return { bg: 'bg-[#E5F2EA]', text: 'text-[#1E6B45]' };
  }
}

export const TipsView: React.FC<TipsViewProps> = ({
  lang,
  strings,
  completedTipIds,
  totalPoints,
  onToggleTip,
}) => {
  const [activeFilter, setActiveFilter] = useState<TipFilter>('all');

  const filteredTips = useMemo(() => {
    if (activeFilter === 'all') return ECO_TIPS;
    return ECO_TIPS.filter((tip) => tip.category === activeFilter);
  }, [activeFilter]);

  return (
    <div className="space-y-5">
      {/* Header & Eco-contribution bar */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#132A1E]">{strings.title}</h1>
          <p className="mt-1 text-sm text-[#4A5D52]">{strings.subtitle}</p>
        </div>

        <div className="text-sm font-semibold text-[#132A1E] tabular-nums whitespace-nowrap shrink-0">
          {strings.completedCounter}:{' '}
          <span className="text-[#1E6B45]">
            {completedTipIds.length}/{ECO_TIPS.length}
          </span>
          <span className="mx-2 text-[#B8B09C]" aria-hidden="true">
            ·
          </span>
          <span className="text-[#1C7C9C]">
            {totalPoints} {strings.pointsSuffix}
          </span>
        </div>
      </div>

      {/* Category Filter Buttons */}
      <div
        className="flex items-center gap-2 overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap"
        role="tablist"
        aria-label={strings.title}
      >
        {FILTER_ORDER.map((filter) => {
          const isActive = activeFilter === filter;
          return (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveFilter(filter)}
              className={`min-h-[42px] px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#1E6B45] text-white'
                  : 'bg-[#FDFCF9] text-[#3B4F43] border border-[#E2DAC7] hover:bg-[#EFEAD9]'
              }`}
            >
              {strings.categories[filter]}
            </button>
          );
        })}
      </div>

      {/* Tips Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredTips.map((tip) => {
          const isDone = completedTipIds.includes(tip.id);
          const style = getCategoryStyle(tip.category);
          const content = tip[lang];

          return (
            <article
              key={tip.id}
              className={`rounded-2xl border p-5 flex flex-col justify-between transition-colors ${
                isDone
                  ? 'bg-[#F3F8F5] border-[#BEDBC9]'
                  : 'bg-[#FDFCF9] border-[#E5DFD0]'
              }`}
            >
              <div>
                <div className="flex items-start gap-3.5">
                  <div
                    className={`w-10 h-10 rounded-xl ${style.bg} ${style.text} flex items-center justify-center shrink-0`}
                  >
                    <EcoIcon name={tip.icon} className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 text-xs text-[#4A5D52]">
                      <span className="font-semibold text-[#3B4F43]">
                        {strings.categoryNames[tip.category]}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums font-medium text-[#1C7C9C]">
                        +{tip.points} {strings.pointsSuffix}
                      </span>
                    </div>
                    <h2 className="mt-1 text-base font-bold text-[#132A1E] leading-snug">
                      {content.title}
                    </h2>
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#3B4F43]">
                  {content.description}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#5C7064]">
                  {content.localContext}
                </p>
              </div>

              <div className="mt-4 pt-3.5 border-t border-[#EAE4D3] flex justify-end">
                <button
                  type="button"
                  onClick={() => onToggleTip(tip.id)}
                  aria-pressed={isDone}
                  className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer w-full sm:w-auto ${
                    isDone
                      ? 'bg-[#1E6B45] text-white hover:bg-[#165335]'
                      : 'bg-[#EEF5F0] text-[#1E6B45] hover:bg-[#DCECE2]'
                  }`}
                >
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>{isDone ? strings.undoneButton : strings.doneButton}</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
