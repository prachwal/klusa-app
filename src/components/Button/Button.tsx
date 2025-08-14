
/**
 * @fileoverview Komponent przycisku do interakcji użytkownika w KLUSA-APP.
 * @packageDocumentation
 */

import './button.css';

/**
 * Props dla komponentu Button.
 * @public
 */
export interface ButtonProps {
    /** Czy przycisk jest głównym CTA na stronie? */
    primary?: boolean;
    /** Kolor tła przycisku */
    backgroundColor?: string;
    /** Rozmiar przycisku */
    size?: 'small' | 'medium' | 'large';
    /** Treść przycisku */
    label: string;
    /** Obsługa kliknięcia */
    onClick?: () => void;
    /** Dodatkowa klasa CSS dla przycisku */
    className?: string;
}

/**
 * Komponent przycisku. Służy do interakcji użytkownika.
 * @example
 * <Button label="Kliknij mnie" onClick={() => alert('Klik!')} />
 * @public
 */
export function Button({
    primary = false,
    size = 'medium',
    backgroundColor,
    label,
    onClick,
    ...props
}: Readonly<ButtonProps>) {
    const mode = primary ? 'storybook-button--primary' : 'storybook-button--secondary';
    return (
        <button
            type="button"
            className={['storybook-button', `storybook-button--${size}`, mode, props.className].filter(Boolean).join(' ')}
            style={{ backgroundColor }}
            onClick={onClick}
            aria-label={label}
        >
            {label}
        </button>
    );
}
