import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import moment from 'moment-timezone';
import { RootState } from '../../root/ReduxStore';
import {
  Customer,
  CustomerListResponse,
  LedgerListResponse,
  ledgerSearchFilterInputs,
  PartyAccountBook,
  Visits,
  AccountDetails,
  CustomerPaymentInvoices,
  PaymentTransactions,
  MessageHistory,
} from './customerModel';
import { getCustomerSearchList } from './customersThunk';

const CUSTOMER_STATE_KEY = 'Customer';
export interface CustomersState {
  data: Customers;
  customerState: CustomerState;
  error: string | null;
  inviteId: string | null;
  searchedCustomer: { [id: string]: Customer };
  totalCount: number | null;
  customerUpdateState: CustomerState;
  ledgerSearchFilterInputs: ledgerSearchFilterInputs;
  invoiceFilterInputs: ledgerSearchFilterInputs;
  paymentFilterInputs: ledgerSearchFilterInputs;
  profileLoadingState: CustomerState;
  customerFilterInfo: CustomerListResponse;
}

export enum CustomerState {
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
  IDLE = 'IDLE',
}

const defaultFilterInfo = {
  startDate: moment().startOf('month').format('YYYY-MM-DD').toString(),
  endDate: moment().endOf('month').format('YYYY-MM-DD').toString(),
  type: 'This Month',
};

type Customers = { [id: string]: Customer };

const initialState: CustomersState = {
  data: {},
  customerState: CustomerState.IDLE,
  inviteId: null,
  error: null,
  searchedCustomer: {},
  totalCount: null,
  customerUpdateState: CustomerState.IDLE,
  ledgerSearchFilterInputs: {
    startDate: moment().startOf('month').format('YYYY-MM-DD').toString(),
    endDate: moment().endOf('month').format('YYYY-MM-DD').toString(),
    type: 'This Month',
    searchKey: '',
    filter: '',
  },
  invoiceFilterInputs: defaultFilterInfo,
  paymentFilterInputs: defaultFilterInfo,
  profileLoadingState: CustomerState.LOADING,
  customerFilterInfo: {
    startRecord: null,
    endRecord: null,
    totalCount: null,
  },
};

const customersSlice = createSlice({
  name: CUSTOMER_STATE_KEY,
  initialState,
  reducers: {
    addCustomerList(state, action: PayloadAction<CustomerListResponse>) {
      const customers = action.payload.records;
      customers?.forEach((constomer) => {
        state.data[constomer.id] = constomer;
      });
      state.totalCount = action.payload.totalCount;
    },
    updatePatyAccountBook(
      state,
      action: PayloadAction<{ partyAccountBook: PartyAccountBook; id: string }>
    ) {
      state.data[action.payload.id].partyAccountBook =
        action.payload.partyAccountBook;
    },
    addInviteId(state, action: PayloadAction<string>) {
      state.inviteId = action.payload;
    },
    updateLedger(
      state,
      action: PayloadAction<{
        ledgerListResponse: LedgerListResponse;
        id: string;
      }>
    ) {
      state.data[action.payload.id].Ledger = action.payload.ledgerListResponse;
    },
    updateInvoices(
      state,
      action: PayloadAction<{
        invoicesListResponse: CustomerPaymentInvoices;
        id: string;
      }>
    ) {
      state.data[action.payload.id].Invoices =
        action.payload.invoicesListResponse;
    },
    updatePayments(
      state,
      action: PayloadAction<{
        paymentsListResponse: PaymentTransactions;
        id: string;
      }>
    ) {
      state.data[action.payload.id].Payments =
        action.payload.paymentsListResponse;
    },
    searchedList(state, action: PayloadAction<CustomerListResponse>) {
      state.searchedCustomer = {};
      const customers = action.payload.records;
      customers?.forEach((customer) => {
        state.searchedCustomer[customer.id] = customer;
        state.data[customer.id] = customer;
      });
      state.customerFilterInfo = action.payload;
    },
    ledgerInformation(state, action: PayloadAction<ledgerSearchFilterInputs>) {
      state.ledgerSearchFilterInputs = action.payload;
    },
    invoiceInformation(state, action: PayloadAction<ledgerSearchFilterInputs>) {
      state.invoiceFilterInputs = action.payload;
    },
    paymentInformation(state, action: PayloadAction<ledgerSearchFilterInputs>) {
      state.paymentFilterInputs = action.payload;
    },
    updateInviteId(state, action: PayloadAction<string>) {
      state.inviteId = action.payload;
    },
    updateVisits(
      state,
      action: PayloadAction<{
        visitResponse: Visits[];
        id: string;
      }>
    ) {
      state.data[action.payload.id].visits = action.payload.visitResponse;
    },
    addAccountDetails(
      state,
      action: PayloadAction<{ accountDetails: AccountDetails; id: string }>
    ) {
      state.data[action.payload.id].accountDetails =
        action.payload.accountDetails;
    },
    updateMessageHistory(
      state,
      action: PayloadAction<{ messageHistory: MessageHistory; id: string }>
    ) {
      state.data[action.payload.id].messageHistory =
        action.payload?.messageHistory;
    },
    clearSession(state) {
      state.data = initialState.data;
      state.searchedCustomer = initialState.searchedCustomer;
      state.totalCount = initialState.totalCount;
      state.customerUpdateState = initialState.customerUpdateState;
      state.ledgerSearchFilterInputs = initialState.ledgerSearchFilterInputs;
      state.invoiceFilterInputs = initialState.invoiceFilterInputs;
      state.inviteId = initialState.inviteId;
    },
  },
  extraReducers: {
    [getCustomerSearchList.fulfilled as unknown as string]: (state, action) => {
      customersSlice.caseReducers.searchedList(state, action);
    },
  },
});

export const getCustomerState = createSelector(
  (state: RootState) => state.customersData.customers,
  (customerState: CustomersState) => {
    return customerState;
  }
);

export const getInviteId = createSelector(
  (state: RootState) => state.customersData.customers.inviteId,
  (inviteId: string) => {
    return inviteId;
  }
);

export const getSearchedCustomer = createSelector(
  (state: RootState) => state.customersData.customers.searchedCustomer,
  (customers: Customers) => {
    return customers;
  }
);

export const getCustomerAccountDetails = createSelector(
  (state: RootState) => state.customersData.customers.accountDetails,
  (accountDetails: AccountDetails) => {
    return accountDetails;
  }
);

export const {
  updatePatyAccountBook,
  updateLedger,
  ledgerInformation,
  invoiceInformation,
  paymentInformation,
  updateInviteId,
  addCustomerList,
  updateVisits,
  addAccountDetails,
  clearSession,
  updateInvoices,
  updatePayments,
  updateMessageHistory,
} = customersSlice.actions;

export default customersSlice.reducer;
