import type { Theme } from './screens/settings';

interface ThemeConfig {
  folder: string;       // URL-encoded folder name
  component: string;    // component number in filename
  back: string;         // back card filename (case differs per theme)
}

const THEME_CONFIG: Record<Theme, ThemeConfig> = {
  code:   { folder: 'code%20vibes',  component: '22', back: 'Back.svg' },
  gaming: { folder: 'gaming',        component: '2',  back: 'Back.svg' },
  da:     { folder: 'DA%20projects', component: '2',  back: 'back.svg' },
  foods:  { folder: 'foods',         component: '3',  back: 'Back.svg' },
};

const BASE_URL = import.meta.env.BASE_URL;

// Builds all 18 card image paths for a given theme
function getCardImages(theme: Theme): string[] {
  const { folder, component } = THEME_CONFIG[theme];
  const base = `${BASE_URL}${folder}/Property%201=Component%20${component}`;

  return [
    `${base}.svg`,
    ...Array.from({ length: 17 }, (_, i) => `${base}-${i + 1}.svg`),
  ];
}

// Returns the back card path for a given theme
export function getCardBack(theme: Theme): string {
  const { folder, back } = THEME_CONFIG[theme];
  return `${BASE_URL}${folder}/${back}`;
}

// Returns shuffled card pairs for the given theme and board size
export function getCardsForSize(
  size: '4x4' | '4x6' | '6x6',
  theme: Theme
): string[] {
  const pairCounts: Record<string, number> = {
    '4x4': 8,
    '4x6': 12,
    '6x6': 18,
  };

  const images  = getCardImages(theme).slice(0, pairCounts[size]);
  const pairs   = [...images, ...images];
  return shuffle(pairs);
}

function shuffle<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
