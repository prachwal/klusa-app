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
});
