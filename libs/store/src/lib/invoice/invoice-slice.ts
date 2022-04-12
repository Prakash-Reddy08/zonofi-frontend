import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import _ from 'lodash';
import { invoiceApi } from './invoice-api';
import { InvoiceRootState, PaymentDetails } from './invoice-model';

export const INVOICE_FEATURE_KEY = 'invoiceData';

export interface InvoiceState {
  paymentDetails: PaymentDetails;
}
export const initialInvoiceState: InvoiceState = {
  paymentDetails: {
    amountToPay: 0,
    canPay: true,
  },
};

export const invoiceSlice = createSlice({
  name: INVOICE_FEATURE_KEY,
  initialState: initialInvoiceState,
  reducers: {
    updatePayableAmount(state, action: PayloadAction<PaymentDetails>) {
      state.paymentDetails = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(
      invoiceApi.endpoints.getInvoiceById.matchFulfilled,
      (state, action) => {
        state.paymentDetails = {
          amountToPay: Number(
            (Math.round(action?.payload?.invoiceAmount * 100) / 100).toFixed(2)
          ),
          canPay: action.payload.invoiceStatus !== 'PD',
        };
      }
    );
    builder.addMatcher(
      invoiceApi.endpoints.getPatyBookAccount.matchFulfilled,
      (state, action) => {
        if (
          !_.isUndefined(action.meta.arg.originalArgs.canUpdatePayment) &&
          action.meta.arg.originalArgs.canUpdatePayment
        ) {
          let amountToUpdate = action?.payload?.overDueAmount;
          if (amountToUpdate === 0) {
            amountToUpdate = action.payload.outStandingBalance;
          }
          state.paymentDetails = {
            amountToPay: Number(
              (Math.round(amountToUpdate * 100) / 100).toFixed(2)
            ),
            canPay: true,
          };
        }
      }
    );
  },
});

export const invoiceReducer = invoiceSlice.reducer;

export const { updatePayableAmount } = invoiceSlice.actions;

export const getPaymentState = (rootState: InvoiceRootState): InvoiceState =>
  rootState[INVOICE_FEATURE_KEY];

export const getPayentDetails = createSelector(
  getPaymentState,
  (state) => state.paymentDetails
);
