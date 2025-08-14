import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';

// Basic smoke test for App

describe('App', () => {
    it('renders Vite + React heading', () => {
        render(<App />);
        expect(screen.getByText(/Vite \+ React/)).toBeInTheDocument();
    });

    it('increments count when button is clicked', () => {
        render(<App />);
        const button = screen.getByRole('button');
        expect(button.textContent).toMatch(/count is 0/);
        fireEvent.click(button);
        expect(button.textContent).toMatch(/count is 1/);
    });
});
