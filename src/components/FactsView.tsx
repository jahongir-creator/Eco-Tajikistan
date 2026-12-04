import { ChevronDown, ChevronUp } from 'lucide-react';
import React, { useState } from 'react';
import { TAJIK_FACTS } from '../data/facts';
import { UIStrings } from '../data/translations';
import { Language } from '../data/types';
import { EcoIcon } from './EcoIcon';

interface FactsViewProps {
  lang: Language;
  strings: UIStrings['facts'];
}

export const FactsView: React.FC<FactsViewProps> = ({ lang, strings }) => {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#132A1E]">{strings.title}</h1>
          <p className="mt-1 text-sm text-[#4A5D52]">{strings.subtitle}</p>
        </div>
        <div className="text-sm font-semibold text-[#1C7C9C] tabular-nums whitespace-nowrap shrink-0">
          {TAJIK_FACTS.length} {strings.totalCountLabel}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {TAJIK_FACTS.map((fact) => {
          const isExpanded = !!expandedIds[fact.id];
          const content = fact[lang];
          const iconColors =
            fact.accent === 'water'
              ? 'bg-[#E3F1F6] text-[#1C7C9C]'
              : fact.accent === 'amber'
                ? 'bg-[#F5EBD6] text-[#9A6011]'
                : 'bg-[#E5F2EA] text-[#1E6B45]';

          return (
            <article
              key={fact.id}
              className="rounded-2xl bg-[#FDFCF9] border border-[#E5DFD0] p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start gap-3.5">
                  <div
                    className={`w-10 h-10 rounded-xl ${iconColors} flex items-center justify-center shrink-0`}
                  >
                    <EcoIcon name={fact.icon} className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-medium text-[#586C60]">
                      {content.region}
                    </div>
                    <h2 className="mt-1 text-base font-bold text-[#132A1E] leading-snug">
                      {content.title}
                    </h2>
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#3B4F43]">
                  {content.summary}
                </p>
              </div>

              {/* Expandable bottom section */}
              <div className="mt-4 pt-3 border-t border-[#EAE4D3]">
                {isExpanded && (
                  <p className="mb-3 text-sm leading-relaxed text-[#2D4035] bg-[#F7F4EC] rounded-xl p-3.5">
                    {content.details}
                  </p>
                )}

                <button
                  type="button"
                  onClick={() => toggleExpand(fact.id)}
                  aria-expanded={isExpanded}
                  className="w-full min-h-[42px] flex items-center justify-between px-2 py-1.5 rounded-xl text-sm font-semibold text-[#1E6B45] hover:bg-[#EEF5F0] transition-colors cursor-pointer"
                >
                  <span>{isExpanded ? strings.collapseBtn : strings.expandBtn}</span>
                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
