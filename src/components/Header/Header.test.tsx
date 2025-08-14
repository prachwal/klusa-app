import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Header } from './Header';

describe('Header', () => {
    it('renders default app name', () => {
        render(<Header />);
        expect(screen.getByText(/KLUSA-APP/)).toBeInTheDocument();
    });

    it('renders custom title', () => {
        render(<Header title="Moja aplikacja" />);
        expect(screen.getByText(/Moja aplikacja/)).toBeInTheDocument();
    });

    it('shows login and signup when logged out', () => {
        render(<Header />);
        expect(screen.getByRole('button', { name: /Log in/i })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /Sign up/i })).toBeInTheDocument();
    });

    it('logs in and shows logout', () => {
        render(<Header />);
        screen.getByRole('button', { name: /Log in/i }).click();
        expect(screen.getByRole('button', { name: /Log out/i })).toBeInTheDocument();
    });

    it('logs out after login', () => {
        render(<Header />);
        screen.getByRole('button', { name: /Log in/i }).click();
        screen.getByRole('button', { name: /Log out/i }).click();
        expect(screen.getByRole('button', { name: /Log in/i })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /Sign up/i })).toBeInTheDocument();
    });
});
