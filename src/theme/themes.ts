export const THEMES = ['light', 'dark', 'ocean', 'grape'] as const;
export type Theme = typeof THEMES[number];