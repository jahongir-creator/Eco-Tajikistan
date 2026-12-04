import {
  ArrowRight,
  BookOpen,
  Check,
  ClipboardCheck,
  Lightbulb,
  MessageCircle,
  RefreshCw,
} from 'lucide-react';
import React, { useMemo, useState } from 'react';
import { QUIZ_LEVELS } from '../data/quiz';
import { ECO_TIPS } from '../data/tips';
import { UIStrings } from '../data/translations';
import { Language, QuizLevelId, TabId } from '../data/types';
import { EcoIcon } from './EcoIcon';

interface HomeViewProps {
  lang: Language;
  strings: UIStrings;
  completedTipIds: string[];
  totalPoints: number;
  quizLevelId: QuizLevelId | null;
  onToggleTip: (tipId: string) => void;
  onNavigate: (tab: TabId) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  lang,
  strings,
  completedTipIds,
  totalPoints,
  quizLevelId,
  onToggleTip,
  onNavigate,
}) => {
  const initialIndex = useMemo(() => {
    const now = new Date();
    const daySeed = now.getFullYear() * 1000 + now.getMonth() * 40 + now.getDate();
    return daySeed % ECO_TIPS.length;
  }, []);

  const [tipIndex, setTipIndex] = useState<number>(initialIndex);
  const dailyTip = ECO_TIPS[tipIndex];
  const isDailyTipDone = completedTipIds.includes(dailyTip.id);

  const handleNextTip = () => {
    if (ECO_TIPS.length <= 1) return;
    let next = Math.floor(Math.random() * ECO_TIPS.length);
    if (next === tipIndex) {
      next = (tipIndex + 1) % ECO_TIPS.length;
    }
    setTipIndex(next);
  };

  const quizLevel = quizLevelId ? QUIZ_LEVELS.find((lvl) => lvl.id === quizLevelId) : null;

  const quickActions: {
    tab: TabId;
    title: string;
    desc: string;
    icon: React.ReactNode;
    accentBg: string;
    accentText: string;
  }[] = [
    {
      tab: 'tips',
      title: strings.home.quickCards.tips.title,
      desc: strings.home.quickCards.tips.desc,
      icon: <Lightbulb className="w-5 h-5" />,
      accentBg: 'bg-[#E5F2EA]',
      accentText: 'text-[#1E6B45]',
    },
    {
      tab: 'quiz',
      title: strings.home.quickCards.quiz.title,
      desc: strings.home.quickCards.quiz.desc,
      icon: <ClipboardCheck className="w-5 h-5" />,
      accentBg: 'bg-[#E3F1F6]',
      accentText: 'text-[#1C7C9C]',
    },
    {
      tab: 'assistant',
      title: strings.home.quickCards.assistant.title,
      desc: strings.home.quickCards.assistant.desc,
      icon: <MessageCircle className="w-5 h-5" />,
      accentBg: 'bg-[#E5F2EA]',
      accentText: 'text-[#1E6B45]',
    },
    {
      tab: 'facts',
      title: strings.home.quickCards.facts.title,
      desc: strings.home.quickCards.facts.desc,
      icon: <BookOpen className="w-5 h-5" />,
      accentBg: 'bg-[#E3F1F6]',
      accentText: 'text-[#1C7C9C]',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Greeting & Contribution Summary */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-center">
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#132A1E] text-balance">
            {strings.home.greeting}
          </h1>
          <p className="mt-2.5 text-[15px] sm:text-base leading-relaxed text-[#42564A] max-w-2xl">
            {strings.home.subtitle}
          </p>
        </div>

        {/* Eco-contribution summary card */}
        <div className="lg:col-span-5 rounded-2xl bg-[#FDFCF9] border border-[#E5DFD0] p-5">
          <div className="text-xs font-semibold text-[#4A5D52]">
            {strings.home.contributionTitle}
          </div>
          <div className="mt-3 grid grid-cols-3 divide-x divide-[#EAE4D3]">
            <div className="pr-3">
              <div className="text-2xl font-bold text-[#1E6B45] tabular-nums">{totalPoints}</div>
              <div className="mt-0.5 text-xs text-[#4A5D52] leading-snug">
                {strings.home.pointsLabel}
              </div>
            </div>
            <div className="px-3">
              <div className="text-2xl font-bold text-[#132A1E] tabular-nums">
                {completedTipIds.length}/{ECO_TIPS.length}
              </div>
              <div className="mt-0.5 text-xs text-[#4A5D52] leading-snug">
                {strings.home.completedTipsLabel}
              </div>
            </div>
            <div className="pl-3">
              <div className="text-sm font-semibold text-[#1C7C9C] leading-tight">
                {quizLevel ? quizLevel[lang].title : strings.home.noQuizYet}
              </div>
              <div className="mt-1 text-xs text-[#4A5D52] leading-snug">
                {strings.home.quizStatusLabel}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Eco-Tip of the Day */}
      <section aria-labelledby="daily-tip-heading">
        <div className="rounded-3xl bg-[#FDFCF9] border border-[#DFD8C5] p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#1E6B45]">
              <span>{strings.home.dailyTipLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#4A5D52]">
                {strings.tips.categoryNames[dailyTip.category]}
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-[#1C7C9C] tabular-nums">
                +{dailyTip.points} {strings.tips.pointsSuffix}
              </span>
            </div>

            <button
              type="button"
              onClick={handleNextTip}
              className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-semibold text-[#3B4F43] bg-[#F2EDE0] hover:bg-[#E7E0CD] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{strings.home.anotherTipBtn}</span>
            </button>
          </div>

          <div className="mt-4 flex items-start gap-4">
            <div
              className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                dailyTip.category === 'water'
                  ? 'bg-[#E3F1F6] text-[#1C7C9C]'
                  : 'bg-[#E5F2EA] text-[#1E6B45]'
              }`}
            >
              <EcoIcon name={dailyTip.icon} className="w-5 h-5" />
            </div>

            <div className="min-w-0 flex-1">
              <h2
                id="daily-tip-heading"
                className="font-display text-lg sm:text-xl font-bold text-[#132A1E] leading-snug"
              >
                {dailyTip[lang].title}
              </h2>
              <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[#3B4F43]">
                {dailyTip[lang].description}
              </p>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#586C60]">
                {dailyTip[lang].localContext}
              </p>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-[#EEE8D8] flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onToggleTip(dailyTip.id)}
              className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                isDailyTipDone
                  ? 'bg-[#E5F2EA] text-[#165335] border border-[#B9DFC8]'
                  : 'bg-[#1E6B45] text-white hover:bg-[#165335]'
              }`}
            >
              <Check className="w-4 h-4" aria-hidden="true" />
              <span>{isDailyTipDone ? strings.home.markedDoneBtn : strings.home.markDoneBtn}</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('tips')}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-2 text-sm font-semibold text-[#1C7C9C] hover:text-[#145B73] transition-colors cursor-pointer"
            >
              <span>{strings.home.quickCards.tips.title}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Quick Navigation Cards */}
      <section aria-labelledby="quick-nav-heading">
        <h2
          id="quick-nav-heading"
          className="text-sm font-semibold text-[#4A5D52] mb-3"
        >
          {strings.home.quickNavTitle}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {quickActions.map((item) => (
            <button
              key={item.tab}
              type="button"
              onClick={() => onNavigate(item.tab)}
              className="group text-left rounded-2xl bg-[#FDFCF9] border border-[#E5DFD0] p-4 sm:p-5 hover:border-[#C5D5C8] transition-colors flex items-start gap-3.5 cursor-pointer min-h-[84px]"
            >
              <div
                className={`w-10 h-10 rounded-xl ${item.accentBg} ${item.accentText} flex items-center justify-center shrink-0`}
              >
                {item.icon}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-base font-semibold text-[#132A1E] group-hover:text-[#1E6B45] transition-colors">
                    {item.title}
                  </span>
                  <ArrowRight
                    className="w-4 h-4 text-[#718479] group-hover:translate-x-0.5 transition-transform shrink-0"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-1 text-sm text-[#4A5D52] leading-snug">{item.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
