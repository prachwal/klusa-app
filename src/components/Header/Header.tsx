/**
 * @fileoverview Komponent nagłówka aplikacji KLUSA.
 * @packageDocumentation
 */
import './header.css';
import { useState } from 'react';
import { useTheme } from '../../hooks/useTheme';
import { Button } from '../index';

/**
 * Props dla komponentu Header.
 * @public
 */
export type HeaderProps = {
    /**
     * Tekst nagłówka do wyświetlenia.
     */
    readonly title?: string;
};

/**
 * Komponent nagłówka aplikacji. Wyświetla tytuł, logo i przyciski logowania/wylogowywania.
 * @example
 * <Header title="Moja aplikacja" isLoggedIn={true} onLogout={() => {}} />
 * @public
 */
export function Header({ title = "KLUSA-APP" }: HeaderProps) {
    /**
     * Stan logowania użytkownika.
     */
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    /**
     * Obsługuje kliknięcie przycisku logowania.
     */
    const handleLogin = () => setIsLoggedIn(true);

    /**
     * Obsługuje kliknięcie przycisku wylogowania.
     */
    const handleLogout = () => setIsLoggedIn(false);

    /**
     * Obsługuje kliknięcie przycisku rejestracji.
     */
    const handleCreateAccount = () => setIsLoggedIn(true);

    const { theme, setTheme } = useTheme();

    const handleToggleTheme = () => {
        setTheme(theme === 'light' ? 'dark' : 'light');
    };

    return (
        <header className="header" aria-label="Nagłówek aplikacji">
            <div className="storybook-header">
                <svg width="32" height="32" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                    <g fill="none" fillRule="evenodd">
                        <path
                            d="M10 0h12a10 10 0 0110 10v12a10 10 0 01-10 10H10A10 10 0 010 22V10A10 10 0 0110 0z"
                            fill="var(--color-surface)"
                        />
                        <path
                            d="M5.3 10.6l10.4 6v11.1l-10.4-6v-11zm11.4-6.2l9.7 5.5-9.7 5.6V4.4z"
                            fill="var(--color-primary)"
                        />
                        <path
                            d="M27.2 10.6v11.2l-10.5 6V16.5l10.5-6zM15.7 4.4v11L6 10l9.7-5.5z"
                            fill="var(--color-info)"
                        />
                    </g>
                </svg>
                <h1>{title}</h1>
                <button
                    className="theme-toggle-btn"
                    onClick={handleToggleTheme}
                    aria-label={theme === 'light' ? 'Włącz tryb ciemny' : 'Włącz tryb jasny'}
                    style={{ marginLeft: 'auto', marginRight: '10px', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
                >
                    {theme === 'light' ? (
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="12" cy="12" r="5" fill="var(--color-primary-light)" />
                            <g stroke="var(--color-primary-light)" strokeWidth="2">
                                <line x1="12" y1="2" x2="12" y2="5" />
                                <line x1="12" y1="19" x2="12" y2="22" />
                                <line x1="2" y1="12" x2="5" y2="12" />
                                <line x1="19" y1="12" x2="22" y2="12" />
                                <line x1="4.22" y1="4.22" x2="6.34" y2="6.34" />
                                <line x1="17.66" y1="17.66" x2="19.78" y2="19.78" />
                                <line x1="4.22" y1="19.78" x2="6.34" y2="17.66" />
                                <line x1="17.66" y1="6.34" x2="19.78" y2="4.22" />
                            </g>
                        </svg>
                    ) : (
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M21 12.79A9 9 0 1111.21 3a7 7 0 109.79 9.79z" fill="var(--color-primary)" />
                        </svg>
                    )}
                </button>
                {isLoggedIn ? (
                    <Button size="small" className="logout-btn" onClick={handleLogout} label="Log out" aria-label="Wyloguj się" />
                ) : (
                    <>
                        <Button size="small" className="login-btn" onClick={handleLogin} label="Log in" aria-label="Zaloguj się" />
                        <Button primary size="small" onClick={handleCreateAccount} label="Sign up" aria-label="Załóż konto" />
                    </>
                )}
            </div>
        </header>
    );
}
