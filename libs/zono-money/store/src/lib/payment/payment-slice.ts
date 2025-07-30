import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { store } from '../root/ReduxStore.store';
import { PaymentDetailsState } from './payment-model';

export const PAYMENT_FEATURE_SLICE = 'paymentData';

interface PaymentDataState {
  paymentCustomerInfo: {
    paymentRefCode?: string;
    customerName?: string;
    status?: string;
    createdBy?: string;
    inviteId?: string;
    id?: string;
  };
  paymentEditData: PaymentDetailsState;
}

const initialPaymentDataState: PaymentDataState = {
  paymentCustomerInfo: {},
  paymentEditData: {
    paymentDetails: [],
    paymentMedia: [],
    paymentInvoice: [],
  },
};

export const paymentSlice = createSlice({
  name: PAYMENT_FEATURE_SLICE,
  initialState: initialPaymentDataState,
  reducers: {
    updatePaymentCustomerInfo: (state, action: PayloadAction<any>) => {
      state.paymentCustomerInfo = action.payload;
    },
    updateEditPaymentDetails: (
      state,
      action: PayloadAction<PaymentDetailsState>
    ) => {
      state.paymentEditData = action.payload;
    },
    clearEditPaymentDetails: (state) => {
      state.paymentEditData = initialPaymentDataState.paymentEditData;
    },
    clearPaymentCustomerInfo: (state) => {
      state.paymentCustomerInfo = initialPaymentDataState.paymentCustomerInfo;
    },
  },
});

export const PaymentDataReducer = paymentSlice.reducer;
export const {
  updatePaymentCustomerInfo,
  updateEditPaymentDetails,
  clearEditPaymentDetails,
  clearPaymentCustomerInfo,
} = paymentSlice.actions;

export const getPaymentDataSliceState = (
  rootState: ReturnType<typeof store.getState>
): PaymentDataState => rootState[PAYMENT_FEATURE_SLICE];

export const getPaymentCustomerInfo = createSelector(
  getPaymentDataSliceState,
  (state) => state.paymentCustomerInfo
);

export const getEditPaymentDetails = createSelector(
  getPaymentDataSliceState,
  (state) => state.paymentEditData
);
