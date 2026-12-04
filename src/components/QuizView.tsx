import { ArrowLeft, Award, CheckCircle2, Leaf, RotateCcw, Share2, Sprout } from 'lucide-react';
import React, { useState } from 'react';
import { QUIZ_LEVELS, QUIZ_QUESTIONS } from '../data/quiz';
import { UIStrings } from '../data/translations';
import { Language, QuizLevel, QuizLevelId } from '../data/types';

export interface SavedQuizResult {
  score: number;
  levelId: QuizLevelId;
  completedAt: string;
}

interface QuizViewProps {
  lang: Language;
  strings: UIStrings['quiz'];
  savedResult: SavedQuizResult | null;
  onSaveResult: (result: SavedQuizResult) => void;
}

function resolveLevel(score: number): QuizLevel {
  return (
    QUIZ_LEVELS.find((lvl) => score >= lvl.minScore && score <= lvl.maxScore) ?? QUIZ_LEVELS[0]
  );
}

const LevelIcon: React.FC<{ icon: QuizLevel['icon']; className?: string }> = ({
  icon,
  className = 'w-7 h-7',
}) => {
  switch (icon) {
    case 'sprout':
      return <Sprout className={className} />;
    case 'leaf':
      return <Leaf className={className} />;
    case 'award':
      return <Award className={className} />;
  }
};

export const QuizView: React.FC<QuizViewProps> = ({
  lang,
  strings,
  savedResult,
  onSaveResult,
}) => {
  const [mode, setMode] = useState<'idle' | 'active' | 'result'>(
    savedResult ? 'result' : 'idle',
  );
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [copiedMsg, setCopiedMsg] = useState(false);

  const startQuiz = () => {
    setAnswers([]);
    setCurrentStep(0);
    setCopiedMsg(false);
    setMode('active');
  };

  const handleSelectOption = (points: number) => {
    const updated = [...answers];
    updated[currentStep] = points;
    setAnswers(updated);

    if (currentStep + 1 < QUIZ_QUESTIONS.length) {
      setCurrentStep(currentStep + 1);
    } else {
      const totalScore = updated.reduce((sum, val) => sum + (val ?? 0), 0);
      const level = resolveLevel(totalScore);
      onSaveResult({
        score: totalScore,
        levelId: level.id,
        completedAt: new Date().toISOString(),
      });
      setMode('result');
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const activeResult =
    mode === 'result' && savedResult
      ? savedResult
      : mode === 'result'
        ? {
            score: answers.reduce((sum, val) => sum + (val ?? 0), 0),
            levelId: resolveLevel(answers.reduce((sum, val) => sum + (val ?? 0), 0)).id,
            completedAt: new Date().toISOString(),
          }
        : null;

  const handleShare = async () => {
    if (!activeResult) return;
    const level = resolveLevel(activeResult.score);
    const shareText = strings.shareTemplate
      .replace('{level}', level[lang].title)
      .replace('{score}', String(activeResult.score));

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: 'ЭкоТоҷикистон',
          text: shareText,
          url: window.location.href,
        });
        return;
      } catch (err: unknown) {
        if ((err as { name?: string })?.name === 'AbortError') {
          return;
        }
      }
    }

    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(shareText);
        setCopiedMsg(true);
        setTimeout(() => setCopiedMsg(false), 3000);
      } catch {
        // Ignore clipboard errors
      }
    }
  };

  if (mode === 'idle') {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="rounded-3xl bg-[#FDFCF9] border border-[#E5DFD0] p-6 sm:p-8">
          <div className="w-12 h-12 rounded-2xl bg-[#E5F2EA] text-[#1E6B45] flex items-center justify-center">
            <Leaf className="w-6 h-6" />
          </div>
          <h1 className="mt-4 font-display text-2xl sm:text-3xl font-bold text-[#132A1E]">
            {strings.title}
          </h1>
          <p className="mt-2.5 text-[15px] leading-relaxed text-[#42564A]">
            {strings.subtitle}
          </p>

          <button
            type="button"
            onClick={startQuiz}
            className="mt-6 w-full sm:w-auto min-h-[48px] px-7 py-3 rounded-xl bg-[#1E6B45] text-white text-sm font-semibold hover:bg-[#165335] transition-colors cursor-pointer"
          >
            {strings.startBtn}
          </button>
        </div>
      </div>
    );
  }

  if (mode === 'active') {
    const question = QUIZ_QUESTIONS[currentStep];
    const progressPercent = ((currentStep + 1) / QUIZ_QUESTIONS.length) * 100;

    return (
      <div className="max-w-2xl mx-auto space-y-5">
        {/* Progress Header */}
        <div>
          <div className="flex items-center justify-between text-xs sm:text-sm font-semibold text-[#4A5D52] tabular-nums">
            <span>
              {strings.questionLabel} {currentStep + 1} {strings.ofLabel} {QUIZ_QUESTIONS.length}
            </span>
            <span>{Math.round(progressPercent)}%</span>
          </div>
          <div className="mt-2 h-2 w-full rounded-full bg-[#E5DFD0] overflow-hidden">
            <div
              className="h-full bg-[#1E6B45] rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Question Card */}
        <div className="rounded-3xl bg-[#FDFCF9] border border-[#E5DFD0] p-5 sm:p-7">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#132A1E] leading-snug text-balance">
            {question[lang]}
          </h2>

          <div className="mt-5 space-y-3">
            {question.options.map((opt, idx) => {
              const isSelected = answers[currentStep] === opt.points;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectOption(opt.points)}
                  className={`w-full text-left min-h-[54px] px-4 py-3.5 rounded-2xl border text-sm sm:text-[15px] leading-snug transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#E5F2EA] border-[#1E6B45] text-[#132A1E] font-semibold'
                      : 'bg-[#FAF8F2] border-[#E5DFD0] text-[#283B30] hover:bg-[#EFEAD9]'
                  }`}
                >
                  {opt[lang]}
                </button>
              );
            })}
          </div>

          {currentStep > 0 && (
            <div className="mt-5 pt-4 border-t border-[#EEE8D8]">
              <button
                type="button"
                onClick={handlePrev}
                className="inline-flex items-center gap-1.5 min-h-[42px] px-3 py-1.5 rounded-xl text-sm font-semibold text-[#4A5D52] hover:bg-[#EFEAD9] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>{strings.prevBtn}</span>
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Result View
  const resultScore = activeResult?.score ?? 0;
  const level = resolveLevel(resultScore);
  const localizedLevel = level[lang];

  return (
    <div className="max-w-2xl mx-auto">
      <div className="rounded-3xl bg-[#FDFCF9] border border-[#E5DFD0] p-6 sm:p-8">
        <div className="flex items-start gap-4">
          <div
            className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${
              level.id === 'hero'
                ? 'bg-[#E5F2EA] text-[#1E6B45]'
                : level.id === 'friend'
                  ? 'bg-[#E3F1F6] text-[#1C7C9C]'
                  : 'bg-[#F5EBD6] text-[#9A6011]'
            }`}
          >
            <LevelIcon icon={level.icon} className="w-7 h-7" />
          </div>

          <div className="min-w-0 flex-1">
            <div className="text-xs font-semibold text-[#4A5D52]">
              {strings.resultTitle} ·{' '}
              <span className="text-[#1C7C9C] tabular-nums">
                {resultScore} {strings.scoreLabel}
              </span>
            </div>
            <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#132A1E]">
              {localizedLevel.title}
            </h1>
            <p className="mt-0.5 text-sm font-medium text-[#1E6B45]">
              {localizedLevel.subtitle}
            </p>
          </div>
        </div>

        <p className="mt-5 text-[15px] leading-relaxed text-[#3B4F43]">
          {localizedLevel.description}
        </p>

        {/* 3 Personal Recommendations */}
        <div className="mt-6 pt-5 border-t border-[#EAE4D3]">
          <h2 className="text-sm font-bold text-[#132A1E]">
            {strings.recommendationsTitle}
          </h2>
          <ul className="mt-3 space-y-3">
            {localizedLevel.tips.map((tipText, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm leading-relaxed text-[#3B4F43]">
                <CheckCircle2
                  className="w-4.5 h-4.5 text-[#1E6B45] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{tipText}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Actions */}
        <div className="mt-6 pt-5 border-t border-[#EAE4D3] flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-xl bg-[#1E6B45] text-white text-sm font-semibold hover:bg-[#165335] transition-colors cursor-pointer"
          >
            <Share2 className="w-4 h-4" aria-hidden="true" />
            <span>{strings.shareBtn}</span>
          </button>

          <button
            type="button"
            onClick={startQuiz}
            className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-xl bg-[#F2EDE0] text-[#132A1E] text-sm font-semibold hover:bg-[#E7E0CD] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>{strings.retakeBtn}</span>
          </button>
        </div>

        {copiedMsg && (
          <div
            role="status"
            className="mt-3 text-xs font-medium text-[#1E6B45]"
          >
            {strings.copiedNotice}
          </div>
        )}
      </div>
    </div>
  );
};
