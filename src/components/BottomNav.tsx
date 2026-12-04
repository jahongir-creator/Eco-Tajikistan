import { BookOpen, ClipboardCheck, Home, Lightbulb, MessageCircle } from 'lucide-react';
import React from 'react';
import { UIStrings } from '../data/translations';
import { TabId } from '../data/types';

interface BottomNavProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  navStrings: UIStrings['nav'];
}

const NAV_ITEMS: { id: TabId; Icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'home', Icon: Home },
  { id: 'tips', Icon: Lightbulb },
  { id: 'quiz', Icon: ClipboardCheck },
  { id: 'assistant', Icon: MessageCircle },
  { id: 'facts', Icon: BookOpen },
];

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onSelectTab, navStrings }) => {
  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FDFCF9]/95 backdrop-blur-md border-t border-[#E5DFD0] pb-safe"
      aria-label="Mobile navigation"
    >
      <div className="grid grid-cols-5 h-[62px]">
        {NAV_ITEMS.map(({ id, Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelectTab(id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center min-h-[44px] px-1 transition-colors cursor-pointer ${
                isActive ? 'text-[#1E6B45]' : 'text-[#5A6D62] hover:text-[#132A1E]'
              }`}
            >
              {isActive && (
                <span
                  className="absolute top-0 left-3 right-3 h-[2.5px] bg-[#1E6B45] rounded-b-full"
                  aria-hidden="true"
                />
              )}
              <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.25]' : 'stroke-[1.75]'}`} />
              <span
                className={`mt-1 text-[11px] leading-none truncate max-w-full ${
                  isActive ? 'font-semibold' : 'font-medium'
                }`}
              >
                {navStrings[id]}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
