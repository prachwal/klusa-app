/**
 * @fileoverview Custom hooki do obsługi Redux w KLUSA-APP.
 * @packageDocumentation
 */
import { useDispatch, useSelector } from 'react-redux';
import type { TypedUseSelectorHook } from 'react-redux';
import type { RootState, AppDispatch } from '../store/store';

/**
 * Hook do pobierania dispatcha z typowaniem.
 * @public
 */
export const useAppDispatch: () => AppDispatch = useDispatch;

/**
 * Hook do pobierania stanu z typowaniem.
 * @public
 */
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
