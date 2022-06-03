import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import _ from 'lodash';
import { PaymentRootState, PaymentSlice } from './payment-model';

export const PAYMENT_FEATURE_KEY = 'paymentData';

export interface PaymentState {
  paymentSlice: PaymentSlice;
}
export const initialPaymentState: PaymentState = {
  paymentSlice: {
    qrImage: '',
  },
};

export const paymentSlice = createSlice({
  name: PAYMENT_FEATURE_KEY,
  initialState: initialPaymentState,
  reducers: {
    addQRImage(state, action: PayloadAction<string>) {
        console.log(action.payload, 'PAYLOAD')
      state.paymentSlice.qrImage = action.payload;
      
    },
  },
});

export const paymentReducer = paymentSlice.reducer;

export const { addQRImage } = paymentSlice.actions;

export const getPaymentSliceState = (rootState: PaymentRootState): PaymentState =>
  rootState[PAYMENT_FEATURE_KEY];

export const getQRCodeBase64 = createSelector(
    getPaymentSliceState ,
  (state) => state.paymentSlice.qrImage
);
