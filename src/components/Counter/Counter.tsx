/**
 * @fileoverview Komponent licznika z obsługą Redux.
 * @packageDocumentation
 */
import { useAppSelector, useAppDispatch } from '../../hooks/reduxHooks';
import { increment } from '../../store/counterSlice';

/**
 * Komponent Counter – wyświetla i inkrementuje licznik z globalnego stanu Redux.
 * @public
 */
export function Counter() {
    const count = useAppSelector((state: { counter: { value: number } }) => state.counter.value);
    const dispatch = useAppDispatch();
    return (
        <div className="card">
            <button onClick={() => dispatch(increment())}>
                count is {count}
            </button>
            <p>
                Edit <code>src/App.tsx</code> and save to test HMR
            </p>
        </div>
    );
}
