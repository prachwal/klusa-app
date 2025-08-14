import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Header } from './Header';

describe('Header', () => {
    it('renders app name', () => {
        render(<Header />);
        expect(screen.getByText(/Acme/)).toBeInTheDocument();
    });

    it('renders welcome message when user is provided', () => {
        render(<Header user={{ name: 'Test User' }} />);
        expect(screen.getByText(/Welcome, Test User!/)).toBeInTheDocument();
    });

    it('renders login and signup buttons when no user', () => {
        render(<Header />);
        expect(screen.getByText(/Log in/)).toBeInTheDocument();
        expect(screen.getByText(/Sign up/)).toBeInTheDocument();
    });
});
