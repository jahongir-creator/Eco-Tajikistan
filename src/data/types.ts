export type Language = 'ru' | 'tj';

export type TabId = 'home' | 'tips' | 'quiz' | 'assistant' | 'facts';

export type TipCategory = 'water' | 'electricity' | 'waste' | 'air' | 'trees';

export type TipFilter = 'all' | TipCategory;

export type IconKey =
  | 'droplets'
  | 'sprout'
  | 'wrench'
  | 'shower'
  | 'recycle'
  | 'zap'
  | 'lightbulb'
  | 'plug'
  | 'sun'
  | 'flame'
  | 'shopping-bag'
  | 'trash'
  | 'leaf'
  | 'package'
  | 'wind'
  | 'home'
  | 'bus'
  | 'car'
  | 'trees'
  | 'shield'
  | 'mountain'
  | 'snowflake'
  | 'waves'
  | 'compass'
  | 'award'
  | 'paw';

export interface LocalizedTipContent {
  title: string;
  description: string;
  localContext: string;
}

export interface EcoTip {
  id: string;
  category: TipCategory;
  icon: IconKey;
  points: number;
  ru: LocalizedTipContent;
  tj: LocalizedTipContent;
}

export interface QuizOption {
  points: 0 | 1 | 2;
  ru: string;
  tj: string;
}

export interface QuizQuestion {
  id: string;
  category: TipCategory;
  ru: string;
  tj: string;
  options: [QuizOption, QuizOption, QuizOption];
}

export type QuizLevelId = 'beginner' | 'friend' | 'hero';

export interface QuizLevel {
  id: QuizLevelId;
  minScore: number;
  maxScore: number;
  icon: 'sprout' | 'leaf' | 'award';
  ru: {
    title: string;
    subtitle: string;
    description: string;
    tips: [string, string, string];
  };
  tj: {
    title: string;
    subtitle: string;
    description: string;
    tips: [string, string, string];
  };
}

export interface TajikFact {
  id: string;
  icon: IconKey;
  accent: 'water' | 'green' | 'amber';
  ru: {
    region: string;
    title: string;
    summary: string;
    details: string;
  };
  tj: {
    region: string;
    title: string;
    summary: string;
    details: string;
  };
}
