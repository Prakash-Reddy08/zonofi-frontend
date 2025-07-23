import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { store } from '../root/ReduxStore.store';

export const PAYMENT_FEATURE_SLICE = 'paymentData';

interface PaymentDataState {
  paymentCustomerInfo: {
    paymentRefCode: string;
    customerName: string;
    status: string;
  };
}

const initialPaymentDataState: PaymentDataState = {
  paymentCustomerInfo: {
    paymentRefCode: '',
    customerName: '',
    status: '',
  },
};

export const paymentSlice = createSlice({
  name: PAYMENT_FEATURE_SLICE,
  initialState: initialPaymentDataState,
  reducers: {
    updatePaymentCustomerInfo: (
      state,
      action: PayloadAction<{
        paymentRefCode: string;
        customerName: string;
        status: string;
      }>
    ) => {
      state.paymentCustomerInfo = action.payload;
    },
  },
});

export const PaymentDataReducer = paymentSlice.reducer;
export const { updatePaymentCustomerInfo } = paymentSlice.actions;

export const getPaymentDataSliceState = (
  rootState: ReturnType<typeof store.getState>
): PaymentDataState => rootState[PAYMENT_FEATURE_SLICE];

export const getPaymentCustomerInfo = createSelector(
  getPaymentDataSliceState,
  (state) => state.paymentCustomerInfo
);
