import { createContext, useContext } from 'react';
import { useColorScheme } from 'react-native';
import { light, dark } from './colors';
import { spacing, radius } from './spacing';
import { typography } from './typography';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const scheme = useColorScheme();
  const colors = scheme === 'dark' ? dark : light;
  return <ThemeContext.Provider value={{ colors, spacing, radius, typography }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const t = useContext(ThemeContext);
  if (!t) throw new Error('useTheme must be used inside ThemeProvider');
  return t;
}
