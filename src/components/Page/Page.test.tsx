import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Page } from './Page';

describe('Page', () => {
    it('renders header and main content', () => {
        render(<Page />);
        expect(screen.getByText(/Acme/)).toBeInTheDocument();
        expect(screen.getByText(/Pages in Storybook/)).toBeInTheDocument();
    });
});
