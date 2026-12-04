import { MountainSnow } from 'lucide-react';
import React from 'react';
import { UIStrings } from '../data/translations';
import { Language, TabId } from '../data/types';
import { PWAInstallButton } from './PWAInstallButton';

interface HeaderProps {
  lang: Language;
  onToggleLang: (lang: Language) => void;
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  strings: UIStrings;
}

const TABS: TabId[] = ['home', 'tips', 'quiz', 'assistant', 'facts'];

export const Header: React.FC<HeaderProps> = ({
  lang,
  onToggleLang,
  activeTab,
  onSelectTab,
  strings,
}) => {
  return (
    <header className="sticky top-0 z-30 h-[54px] bg-[#F7F4EC]/92 backdrop-blur-md border-b border-[#E5DFD0]">
      <div className="max-w-5xl mx-auto h-full px-4 flex items-center justify-between gap-4">
        {/* Zone 1: Brand Title */}
        <button
          type="button"
          onClick={() => onSelectTab('home')}
          className="flex items-center gap-2 text-left whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E6B45] rounded-lg"
        >
          <span className="w-8 h-8 rounded-lg bg-[#1E6B45] text-white flex items-center justify-center shrink-0">
            <MountainSnow className="w-4.5 h-4.5" aria-hidden="true" />
          </span>
          <span className="font-display text-base sm:text-lg font-bold tracking-tight text-[#132A1E]">
            {strings.appName}
          </span>
        </button>

        {/* Zone 2: Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6" aria-label="Main navigation">
          {TABS.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => onSelectTab(tab)}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#1E6B45] font-semibold'
                    : 'text-[#4A5D52] hover:text-[#132A1E]'
                }`}
              >
                {strings.nav[tab]}
                {isActive && (
                  <span
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#1E6B45] rounded-full"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Language Switcher & PWA Install */}
        <div className="flex items-center gap-2 shrink-0">
          <PWAInstallButton strings={strings.pwa} />

          <div
            className="inline-flex items-center p-0.5 rounded-xl bg-[#EAE4D3] border border-[#DDD5C0]"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => onToggleLang('ru')}
              aria-pressed={lang === 'ru'}
              className={`min-h-[34px] px-2.5 rounded-[10px] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'ru'
                  ? 'bg-[#FDFCF9] text-[#132A1E] shadow-xs'
                  : 'text-[#4A5D52] hover:text-[#132A1E]'
              }`}
            >
              RU
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('tj')}
              aria-pressed={lang === 'tj'}
              className={`min-h-[34px] px-2.5 rounded-[10px] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'tj'
                  ? 'bg-[#FDFCF9] text-[#132A1E] shadow-xs'
                  : 'text-[#4A5D52] hover:text-[#132A1E]'
              }`}
            >
              ТҶ
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
