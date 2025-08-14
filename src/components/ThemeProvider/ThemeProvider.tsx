/**
 * @fileoverview ThemeProvider z obsługą motywu i zapisem w localStorage.
 * @public
 */
import { useEffect, useState, useMemo, type ReactNode } from 'react';
import { ThemeContext } from './ThemeContext';

export type Theme = 'light' | 'dark';

export interface ThemeContextValue {
    theme: Theme;
    setTheme: (theme: Theme) => void;
}

const THEME_KEY = 'klusa-theme';

/**
 * Provider motywu. Ustawia klasę na elemencie `body` i zapisuje wybór w localStorage.
 * @param props - właściwości komponentu
 * @param props.children - dzieci React
 */
export function ThemeProvider({ children }: { readonly children: ReactNode }) {
    const themeState = useState<Theme>(() => {
        if (typeof window === 'undefined') {
            return 'light'; // Domyślny motyw, jeśli nie ma dostępu do localStorage (np. podczas renderowania po stronie serwera)
        }
        const storedTheme = localStorage.getItem(THEME_KEY);
        return storedTheme === 'dark' ? 'dark' : 'light';
    });
    const [theme, setThemeState] = themeState;

    useEffect(() => {
        const root = document.documentElement;
        root.classList.remove('light', 'dark');
        root.classList.add(theme);
        localStorage.setItem(THEME_KEY, theme);
        // Debug logowanie
        console.log('[ThemeProvider] theme:', theme);
        console.log('[ThemeProvider] root.classList:', root.classList.value);
        // Diagnostyka: sprawdź czy klasa jest ustawiona
        if (!root.classList.contains('light') && !root.classList.contains('dark')) {
            console.warn('[ThemeProvider] UWAGA: <html> nie ma klasy .light ani .dark! Mechanizm motywu nie zadziała.');
        } else {
            console.log('[ThemeProvider] <html> ma klasę:', theme);
        }
        // Wypisz wszystkie zmienne CSS
        const styles = getComputedStyle(root);
        const tokens = [
            '--color-primary', '--color-surface', '--color-bg-light', '--color-bg-dark', '--color-text', '--color-on-primary', '--color-border', '--color-shadow', '--color-muted', '--color-success-bg', '--color-success-text', '--color-info', '--color-primary-hover', '--color-primary-light', '--color-primary-alt', '--color-bg-darker', '--color-text-dark', '--color-on-surface'
        ];
        tokens.forEach(token => {
            console.log(`[ThemeProvider] ${token}:`, styles.getPropertyValue(token));
        });
    }, [theme]);

    const setTheme = (newTheme: Theme) => {
        setThemeState(newTheme);
    };

    // Zapewnia stabilny obiekt value dla ThemeContext.Provider
    const contextValue = useMemo(() => ({ theme, setTheme }), [theme, setTheme]);

    return (
        <ThemeContext.Provider value={contextValue}>
            {children}
        </ThemeContext.Provider>
    );
}
