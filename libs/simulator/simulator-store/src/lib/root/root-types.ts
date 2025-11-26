import { TypedUseSelectorHook, useSelector } from 'react-redux';
import { store } from './store';

// ✅ Typed Selector Hook
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
