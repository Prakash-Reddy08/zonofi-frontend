import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { SelectedUPIApp } from '@zonofi/helpers';
import _ from 'lodash';
import { invoiceApi } from './invoice-api';
import {
  CustomerRoutesResponse,
  CustomersEntity,
  InvoiceRootState,
  InvoiceSummary,
  PaymentDetails,
  PendingInvoiceResponse,
  UnpaidInvoiceItem,
} from './invoice-model';

export const INVOICE_FEATURE_KEY = 'invoiceData';

export interface InvoiceState {
  paymentDetails: PaymentDetails;
  customerGroup: CustomerRoutesResponse;
  customerInfo: CustomersEntity | undefined;
  unpaidInvoiceItems: UnpaidInvoiceItem[];
  filterText: string;
  pendingInvoicesSummary?: InvoiceSummary;
}

export const initialInvoiceState: InvoiceState = {
  paymentDetails: {
    amountToPay: 0,
    canPay: true,
    selectedUPIOption: SelectedUPIApp.OTHERS,
  },
  customerGroup: {
    customerGroupId: '',
    customerGroupName: '',
  },
  customerInfo: undefined,
  unpaidInvoiceItems: [],
  filterText: '',
  pendingInvoicesSummary: undefined,
};

export const invoiceSlice = createSlice({
  name: INVOICE_FEATURE_KEY,
  initialState: initialInvoiceState,
  reducers: {
    updatePayableAmount(state, action: PayloadAction<PaymentDetails>) {
      state.paymentDetails = action.payload;
    },
    updateSelectedUPIApp(state, action: PayloadAction<SelectedUPIApp>) {
      state.paymentDetails.selectedUPIOption = action.payload;
    },
    selectCustomerGroup(state, action: PayloadAction<CustomerRoutesResponse>) {
      state.customerGroup = action.payload;
    },
    selectCustomerInfo(state, action: PayloadAction<CustomersEntity>) {
      state.customerInfo = action.payload;
    },
    selectUnpaidInvoiceItems(
      state,
      action: PayloadAction<UnpaidInvoiceItem[]>
    ) {
      state.unpaidInvoiceItems = action.payload;
    },
    resetRoutesData(state, action: PayloadAction<void>) {
      state.unpaidInvoiceItems = initialInvoiceState.unpaidInvoiceItems;
      state.customerGroup = initialInvoiceState.customerGroup;
      state.customerInfo = initialInvoiceState.customerInfo;
    },
    filterList(state, action: PayloadAction<string>) {
      state.filterText = action.payload;
    },
    updatePendingInvoicesSummary(state, action: PayloadAction<InvoiceSummary>) {
      state.pendingInvoicesSummary = action?.payload;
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
  },
});

export const invoiceReducer = invoiceSlice.reducer;

export const {
  updatePayableAmount,
  updateSelectedUPIApp,
  selectCustomerGroup,
  selectCustomerInfo,
  selectUnpaidInvoiceItems,
  resetRoutesData,
  filterList,
  updatePendingInvoicesSummary,
} = invoiceSlice.actions;

export const getInvoiceState = (rootState: InvoiceRootState): InvoiceState =>
  rootState[INVOICE_FEATURE_KEY];

export const getPaymentDetails = createSelector(
  getInvoiceState,
  (state) => state.paymentDetails
);

export const getSelectedCustomerGroup = createSelector(
  getInvoiceState,
  (state) => state.customerGroup
);

export const getSelectedCustomerInfo = createSelector(
  getInvoiceState,
  (state) => state.customerInfo
);

export const getUnpaidInvoiceItemArray = createSelector(
  getInvoiceState,
  (state) => state.unpaidInvoiceItems
);
export const getPendingInvoicesSummary = createSelector(
  getInvoiceState,
  (state) => state.pendingInvoicesSummary
);

export const getFilterText = createSelector(
  getInvoiceState,
  (state) => state.filterText
);
