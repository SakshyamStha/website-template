export interface ThemePreset {
  id: string;
  label: string;
  swatch: string;
}

export const THEME_PRESETS: ThemePreset[] = [
  { id: 'jade', label: 'Jade and saffron', swatch: 'linear-gradient(135deg, #0f4a4e 50%, #e0a526 50%)' },
  { id: 'midnight', label: 'Midnight', swatch: 'linear-gradient(135deg, #1b2347 50%, #e5b94a 50%)' },
  { id: 'rose', label: 'Rose and gold', swatch: 'linear-gradient(135deg, #6b1f2a 50%, #d9b04a 50%)' },
  { id: 'forest', label: 'Forest', swatch: 'linear-gradient(135deg, #1f4a2f 50%, #d9962b 50%)' },
];
