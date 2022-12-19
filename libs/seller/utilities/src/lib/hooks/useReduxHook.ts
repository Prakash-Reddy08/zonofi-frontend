import React from 'react';
import {
  createDispatchHook,
  createSelectorHook,
  ReactReduxContextValue,
  TypedUseSelectorHook,
  useSelector,
} from 'react-redux';
import { RootState } from '@zonofi/seller-rtk-store';
import { AnyAction } from '@reduxjs/toolkit';
import { rtkStoreContext } from '@zonofi/shared';

export const useAppSelector: TypedUseSelectorHook<RootState> =
  createSelectorHook(rtkStoreContext);
