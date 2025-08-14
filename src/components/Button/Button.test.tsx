import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Button } from './Button';

describe('Button', () => {
    it('renders with label', () => {
        render(<Button label="Click me" />);
        expect(screen.getByRole('button')).toHaveTextContent(/Click me/);
    });

    it('calls onClick when clicked', () => {
        const handleClick = vi.fn();
        render(<Button label="Click" onClick={handleClick} />);
        fireEvent.click(screen.getByRole('button'));
        expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('applies primary style', () => {
        render(<Button label="Primary" primary />);
        expect(screen.getByRole('button').className).toMatch(/storybook-button--primary/);
    });
});
