import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PaymentDetails, PaymentRootState } from '.';

export const PAYMENT_FEATURE_KEY = 'paymentData';

export interface PaymentState {
  paymentDetails: PaymentDetails;
  error: string;
}
export const initialPaymnetState: PaymentState = {
  paymentDetails: {
    amountToPay: 0,
    sellerDetails: {
      id: '',
      name: '',
    },
    buyerDetails: {
      id: '',
      name: '',
    },
    inviteId: ''
  },
  error: '',
};

export const paymentSlice = createSlice({
  name: PAYMENT_FEATURE_KEY,
  initialState: initialPaymnetState,
  reducers: {
    updatePaymentDetails(state, action: PayloadAction<PaymentDetails>) {
      state.paymentDetails = action.payload;
    },
  },
});

export const paymentReducer = paymentSlice.reducer;

export const {  updatePaymentDetails } = paymentSlice.actions;


export const getPaymentState = (rootState: PaymentRootState): PaymentState =>
  rootState[PAYMENT_FEATURE_KEY];

export const getPaymentDetails = createSelector(getPaymentState,(state)=> state.paymentDetails)
