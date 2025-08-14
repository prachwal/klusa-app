/**
 * @fileoverview Hook do obsługi motywu aplikacji z zapisem w localStorage.
 * @public
 */
import { useContext } from 'react';
import { ThemeContext } from '../components/ThemeProvider/ThemeContext';

/**
 * Zwraca aktualny motyw i funkcję do jego zmiany.
 * @returns {object} { theme, setTheme }
 * @example
 * const { theme, setTheme } = useTheme();
 */
export function useTheme() {
    return useContext(ThemeContext);
}
