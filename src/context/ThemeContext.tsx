import { createContext, useContext, useState } from 'react';

export type Theme = { 
  backgroundColor: string; 
  textColor: string; 
  sidebarBackgroundColor: string; 
  accentColor: string;
};

const themes = {
  pastel: { 
    backgroundColor: '#fce7f3', 
    textColor: '#831843', 
    sidebarBackgroundColor: '#fbcfe8',
    accentColor: '#db2777' 
  },
  light: { 
    backgroundColor: '#ffffff', 
    textColor: '#000000', 
    sidebarBackgroundColor: '#f3f4f6',
    accentColor: '#0369a1' 
  },
  dark: { 
    backgroundColor: '#1f2937', 
    textColor: '#d1d5db', 
    sidebarBackgroundColor: '#111827',
    accentColor: '#60a5fa' 
  },
};

const ThemeContext = createContext<{
  backgroundColor: string;
  textColor: string;
  sidebarBackgroundColor: string;
  accentColor: string;
  setTheme: (theme: keyof typeof themes) => void;
}>({
  backgroundColor: themes.light.backgroundColor,
  textColor: themes.light.textColor,
  sidebarBackgroundColor: themes.light.sidebarBackgroundColor,
  accentColor: themes.light.accentColor,
  setTheme: () => {},
});

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [theme, setTheme] = useState<keyof typeof themes>('light');

  return (
    <ThemeContext.Provider
      value={{
        backgroundColor: themes[theme].backgroundColor,
        textColor: themes[theme].textColor,
        sidebarBackgroundColor: themes[theme].sidebarBackgroundColor,
        accentColor: themes[theme].accentColor,
        setTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
