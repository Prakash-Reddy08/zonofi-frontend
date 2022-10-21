import { SellerRootState } from '@zonofi/seller-rtk-store';
import { TypedUseSelectorHook, useSelector } from 'react-redux';

export const useAppSelector: TypedUseSelectorHook<SellerRootState> =
  useSelector;
