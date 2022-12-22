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
  CustomerPartyAccount,
  ReminderPayload,
  ReminderRecord,
  InviteIds,
} from './customerModel';
import { getCustomerSearchList } from './customersThunk';
import _ from 'lodash';

const CUSTOMER_STATE_KEY = 'Customer';
export interface CustomersState {
  data: Customers;
  outStandingCustomers: Customer[];
  reminderPayload: ReminderPayload;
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
  isAllCustomersTab: boolean;
  isSelectAllCustomers: boolean;
  remindersData: ReminderRecord[];
  isSelectAllReminders: boolean;
  selectedCustomerIds: InviteIds[];
  filterCustomerData: Customers;
  filterSearchedCustomer: { [id: string]: Customer };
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
  outStandingCustomers: null,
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
  isAllCustomersTab: true,
  isSelectAllCustomers: false,
  reminderPayload: null,
  remindersData: null,
  isSelectAllReminders: false,
  selectedCustomerIds: [],
  filterCustomerData: {},
  filterSearchedCustomer: {},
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
    addFilterCustomerList(state, action: PayloadAction<CustomerListResponse>) {
      const customers = action.payload.records;
      customers?.forEach((constomer) => {
        state.filterCustomerData[constomer.id] = constomer;
      });
    },
    addOutstandingCustomerList(
      state,
      action: PayloadAction<CustomerPartyAccount>
    ) {
      const customers = action.payload.customers;
      const ids = state.selectedCustomerIds.map((x) => x.inviteId);
      const updatedCustomers = customers.map((customer) => {
        return {
          ...customer,
          id: customer.inviteId,
          cityName: customer.city,
          distributorCode: customer.customerCode,
          lastPaymentDate: customer?.lastPayment?.paymentDate,
          dueDate: customer?.dueInvoice?.dueDate,
          isSelected: ids.includes(customer.inviteId),
        };
      });
      state.isSelectAllCustomers = updatedCustomers.every(
        (x) => x.isSelected === true
      );
      state.outStandingCustomers = updatedCustomers;
    },
    addRemindersData(state, action: PayloadAction<ReminderRecord[]>) {
      const data = action.payload;
      const updatedRecords = data.map((reminder) => {
        return {
          ...reminder,
          isSelected: false,
        };
      });
      state.remindersData = updatedRecords;
    },
    updateSelectedTab(state, action: PayloadAction<boolean>) {
      state.isAllCustomersTab = action.payload;
    },
    updateSelectAllCustomers(state, action) {
      state.isSelectAllCustomers = action.payload?.isAllSelected;
      const data = state.outStandingCustomers.map((customer) => {
        return {
          ...customer,
          isSelected: action.payload?.isAllSelected,
        };
      });
      state.outStandingCustomers = data;
      const updateAdded = state.outStandingCustomers.map((x) => {
        return {
          inviteId: x.inviteId,
          profilePic: x.profilePic,
          companyName: x.companyName,
        };
      });
      const updateRemoved = state.selectedCustomerIds.filter((x) =>
        state.outStandingCustomers.every((y) => x.inviteId !== y.inviteId)
      );

      state.selectedCustomerIds = action.payload?.isAllSelected
        ? _.unionBy(state.selectedCustomerIds, updateAdded, 'inviteId')
        : updateRemoved;
    },
    updateCustomerSelectionById(state, action) {
      const index = state.outStandingCustomers.findIndex(
        (x) => x.id === action.payload?.id
      );
      state.outStandingCustomers[index].isSelected = action.payload.selected;
      state.isSelectAllCustomers = state.outStandingCustomers.every(
        (x) => x.isSelected === true
      );
      action.payload?.selected
        ? state.selectedCustomerIds.push({
            inviteId: state.outStandingCustomers[index]?.inviteId,
            profilePic: state.outStandingCustomers[index]?.profilePic,
            companyName: state.outStandingCustomers[index]?.companyName,
          })
        : (state.selectedCustomerIds = state.selectedCustomerIds.filter(
            (x) => x.inviteId !== state.outStandingCustomers[index]?.inviteId
          ));
    },
    updateReminderPayload(state, action: PayloadAction<ReminderPayload>) {
      state.reminderPayload = {
        ...state.reminderPayload,
        ...action.payload,
      };
    },
    updateReminderSelectionById(state, action) {
      const index = state.remindersData.findIndex(
        (x) => x.id === action.payload?.id
      );
      state.remindersData[index].isSelected = action.payload.selected;
      state.isSelectAllReminders = state.remindersData.every(
        (x) => x.isSelected === true
      );
    },
    selectSingleReminder(state, action) {
      const data = state.remindersData.map((x) => {
        return {
          ...x,
          isSelected: x.id === action.payload?.id,
        };
      });
      state.remindersData = data;
      state.isSelectAllReminders = data.every((x) => x.isSelected === true);
    },
    clearSelectedCustomers(state) {
      state.selectedCustomerIds = [];
      state.isSelectAllCustomers = false;
      state.outStandingCustomers = state.outStandingCustomers.map((x) => {
        return {
          ...x,
          isSelected: false,
        };
      });
    },
    clearReminderPayload(state) {
      state.reminderPayload = initialState.reminderPayload;
    },
    updateSelectAllReminders(state, action) {
      state.isSelectAllReminders = action.payload?.isAllSelected;
      const data = state.remindersData.map((reminder) => {
        return {
          ...reminder,
          isSelected: action.payload?.isAllSelected,
        };
      });
      state.remindersData = data;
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
    filterSearchedList(state, action: PayloadAction<CustomerListResponse>) {
      state.filterSearchedCustomer = {};
      const customers = action.payload.records;
      customers?.forEach((customer) => {
        state.filterSearchedCustomer[customer.id] = customer;
      });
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
      state.filterCustomerData = initialState.filterCustomerData;
      state.filterSearchedCustomer = initialState.filterSearchedCustomer;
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
  addOutstandingCustomerList,
  updateSelectedTab,
  updateSelectAllCustomers,
  updateCustomerSelectionById,
  updateReminderPayload,
  addRemindersData,
  updateSelectAllReminders,
  updateReminderSelectionById,
  selectSingleReminder,
  clearSelectedCustomers,
  clearReminderPayload,
  addFilterCustomerList,
  filterSearchedList,
} = customersSlice.actions;

export default customersSlice.reducer;
