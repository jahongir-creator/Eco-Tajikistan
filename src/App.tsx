import { useEffect, useMemo, useState } from 'react';
import { AssistantView } from './components/AssistantView';
import { BottomNav } from './components/BottomNav';
import { FactsView } from './components/FactsView';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { OfflineIndicator } from './components/OfflineIndicator';
import { QuizView, SavedQuizResult } from './components/QuizView';
import { TipsView } from './components/TipsView';
import { ECO_TIPS } from './data/tips';
import { TRANSLATIONS } from './data/translations';
import { Language, TabId } from './data/types';
import { useLocalStorage } from './hooks/useLocalStorage';

export default function App() {
  const [lang, setLang] = useLocalStorage<Language>('ecotj_lang', 'ru');
  const [completedTipIds, setCompletedTipIds] = useLocalStorage<string[]>('ecotj_completed_tips', []);
  const [quizResult, setQuizResult] = useLocalStorage<SavedQuizResult | null>('ecotj_quiz_result', null);
  const [activeTab, setActiveTab] = useState<TabId>('home');

  const strings = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.lang = lang === 'tj' ? 'tg' : 'ru';
  }, [lang]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  const totalPoints = useMemo(() => {
    const completedSet = new Set(completedTipIds);
    return ECO_TIPS.reduce(
      (sum, tip) => (completedSet.has(tip.id) ? sum + tip.points : sum),
      0,
    );
  }, [completedTipIds]);

  const handleToggleTip = (tipId: string) => {
    setCompletedTipIds((prev) =>
      prev.includes(tipId) ? prev.filter((id) => id !== tipId) : [...prev, tipId],
    );
  };

  return (
    <div className="min-h-dvh flex flex-col bg-[#F7F4EC] text-[#132A1E]">
      <Header
        lang={lang}
        onToggleLang={setLang}
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        strings={strings}
      />

      <OfflineIndicator message={strings.pwa.offlineBadge} />

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 pt-5 pb-24 md:py-8">
        {activeTab === 'home' && (
          <HomeView
            lang={lang}
            strings={strings}
            completedTipIds={completedTipIds}
            totalPoints={totalPoints}
            quizLevelId={quizResult?.levelId ?? null}
            onToggleTip={handleToggleTip}
            onNavigate={setActiveTab}
          />
        )}

        {activeTab === 'tips' && (
          <TipsView
            lang={lang}
            strings={strings.tips}
            completedTipIds={completedTipIds}
            totalPoints={totalPoints}
            onToggleTip={handleToggleTip}
          />
        )}

        {activeTab === 'quiz' && (
          <QuizView
            lang={lang}
            strings={strings.quiz}
            savedResult={quizResult}
            onSaveResult={setQuizResult}
          />
        )}

        {activeTab === 'assistant' && (
          <AssistantView lang={lang} strings={strings.assistant} />
        )}

        {activeTab === 'facts' && (
          <FactsView lang={lang} strings={strings.facts} />
        )}
      </main>

      <BottomNav
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        navStrings={strings.nav}
      />
    </div>
  );
}
