import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { THEMES, Theme } from './themes';

interface ThemeCtx {
    theme: Theme;
    setTheme: (t: string) => void;
    themes: Theme[];
}

const ThemeContext = createContext<ThemeCtx | null>(null);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [theme, setThemeState] = useState<Theme>(() => {
        const saved = localStorage.getItem('theme') as Theme | null;
        return (saved && THEMES.includes(saved)) ? saved : 'light';
    });

    const setTheme = (t: string) => {
        const next = (THEMES as readonly string[]).includes(t) ? (t as Theme) : 'light';
        setThemeState(next);
        localStorage.setItem('theme', next);
    };

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);

    const value = useMemo(() => ({ theme, setTheme, themes: [...THEMES] }), [theme]);
    return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => {
    const ctx = useContext(ThemeContext);
    if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
    return ctx;
};