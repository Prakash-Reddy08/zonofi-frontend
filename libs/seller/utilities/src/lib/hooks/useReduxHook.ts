import { TypedUseSelectorHook, useSelector } from 'react-redux';
import { RootState } from '@zonofi/seller-rtk-store';

export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
