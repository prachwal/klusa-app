import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { store } from '../../store/store';
import { Counter } from './Counter';

describe('Counter', () => {
    it('renders and increments', () => {
        render(
            <Provider store={store}>
                <Counter />
            </Provider>
        );
        const button = screen.getByRole('button');
        expect(button).toHaveTextContent(/count is 0/i);
        button.click();
        expect(button).toHaveTextContent(/count is 1/i);
    });
});
