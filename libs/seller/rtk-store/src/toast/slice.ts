/* eslint-disable @nrwl/nx/enforce-module-boundaries */
import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ErrorVariants } from '@zonofi/zono-money-helpers';
import { RootState } from '../root';
import { Toast } from './model';
import { ErrorVariants } from '@zonofi/seller-utilities';

export const TOAST_FEATURE_KEY = 'toast';

export const initialToastState: Toast = {
  canDisplay: false,
  message: '',
  responseStatus: '',
  type: ErrorVariants.SUCCESS,
};

export const toastSlice = createSlice({
  name: TOAST_FEATURE_KEY,
  initialState: initialToastState,
  reducers: {
    showToast(state, action: PayloadAction<Toast>) {
      state.canDisplay = true;
      state.message = action.payload.message;
      state.responseStatus = action.payload.responseStatus;
      state.type = action.payload.type;
    },
    hideToast(state) {
      state.canDisplay = false;
    },
  },
});

export const toastReducer = toastSlice.reducer;

export const { showToast, hideToast } = toastSlice.actions;

export const getToastState = (rootState: SellerRootState): Toast =>
  rootState[TOAST_FEATURE_KEY];

export const getToastVisibility = createSelector(
  getToastState,
  (state) => state.canDisplay
);

export const getToast = createSelector(getToastState, (state) => state);
