import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { SellerRootState } from '../root';

export const PAYMENT_FEATURE_KEY = 'paymentData';

export interface PaymentState {
  qrImage: string;
  paymentRequestId: string;
}

export const initialPaymentState: PaymentState = {
  qrImage: '',
  paymentRequestId: '',
};

export const paymentSlice = createSlice({
  name: PAYMENT_FEATURE_KEY,
  initialState: initialPaymentState,
  reducers: {
    addQRImage(state, action: PayloadAction<string>) {
      state.qrImage = action.payload;
    },
    updatePaymentRequestId(state, action: PayloadAction<string>) {
      state.paymentRequestId = action.payload;
    },
  },
});

export const paymentReducer = paymentSlice.reducer;

export const { addQRImage, updatePaymentRequestId } = paymentSlice.actions;

export const getPaymentSliceState = (
  rootState: SellerRootState
): PaymentState => rootState[PAYMENT_FEATURE_KEY];

export const getQRCodeBase64 = createSelector(
  getPaymentSliceState,
  (state) => state.qrImage
);

export const getPaymentRequestId = createSelector(
  getPaymentSliceState,
  (state) => state.paymentRequestId
);
