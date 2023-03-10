import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { 
  Customer,
  ReminderPayload,
  CustomerListResponse, 
  CustomerPartyAccount,
  InviteIds
} from './model';
import { RootState } from '../root';
import { FormValue } from '@zonofi/shared';

export const CUSTOMER_FEATURE_KEY = 'customerData';

type Customers = { [id: string]: Customer };
export interface PaymentState {
  isAllCustomersTab: boolean;
  customers: Customers;
  reminderPayload: ReminderPayload | null;
  outStandingCustomers: Customer[] | null;
  searchedCustomer: { [id: string]: Customer };
  customerFilterInfo: CustomerListResponse;
  isSelectAllCustomers: boolean;
  selectedCustomerIds: InviteIds[];
}

export const initialCustomerState: PaymentState = {
  reminderPayload: null,
  customers: {},
  outStandingCustomers: null,
  searchedCustomer: {},
  isAllCustomersTab: true,
  isSelectAllCustomers: false,
  customerFilterInfo: {
    startRecord: null,
    endRecord: null,
    totalCount: null,
  },
  selectedCustomerIds: [],
};

export const paymentSlice = createSlice({
  name: CUSTOMER_FEATURE_KEY,
  initialState: initialCustomerState,
  reducers: {
    addCustomerList(state, action: PayloadAction<CustomerListResponse>) {
      const customers = action.payload.records;
      customers?.forEach((constomer) => {
        state.customers[constomer.id] = constomer;
      });
    },
    updateSelectedTab(state, action: PayloadAction<boolean>) {
      state.isAllCustomersTab = action.payload;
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
    updateReminderPayload(state, action: PayloadAction<ReminderPayload>) {
        state.reminderPayload = {
          ...state.reminderPayload,
          ...action.payload,
        };
    },
    searchedList(state, action: PayloadAction<CustomerListResponse>) {
        state.searchedCustomer = {};
        const customers = action.payload.records;
        customers?.forEach((customer) => {
          state.searchedCustomer[customer.id] = customer;
          state.customers[customer.id] = customer;
        });
        state.customerFilterInfo = action.payload;
      },
  },
});

export const paymentReducer = paymentSlice.reducer;

export const {
  addCustomerList,
  updatedCustomers,
  addOutstandingCustomerList,
  customerFilterList,
} = paymentSlice.actions;

export const getPaymentSliceState = (rootState: RootState): PaymentState =>
  rootState[CUSTOMER_FEATURE_KEY];



export const getCustomerFilterList = createSelector(
  getPaymentSliceState,
  (state) => state.customerFilter
);
