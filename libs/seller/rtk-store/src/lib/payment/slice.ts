import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { 
  CustomerPaymentFilter,
  PaymentMode, 
  Customer, 
  ReminderPayload,
  CustomerListResponse, 
} from './model';
import { RootState } from '../root';
import { FormValue } from '@zonofi/shared';

export const PAYMENT_FEATURE_KEY = 'paymentData';

type Customers = { [id: string]: Customer };
export interface PaymentState {
  qrImage: string;
  paymentRequestId: string;
  paymentMode?: PaymentMode;
  reminderPayload: ReminderPayload | null;
  amountPaid: number;
  paymentDate?: Date;
  manualPaymentFormValid: boolean;
  manualPaymentForm: FormValue[];
  bottomSheetModalState?: boolean;
  customerPaymentSearch: boolean;
  customerPaymentFilter: CustomerPaymentFilter;
  customerBottomSheetModalState?: boolean;
  isAllCustomersTab: boolean;
  customers: Customers;
  outStandingCustomers: Customer[] | null;
  searchedCustomer: { [id: string]: Customer };
  customerFilterInfo: CustomerListResponse;
  customerFilter: CustomerPaymentFilter;
}

export const initialPaymentState: PaymentState = {
  qrImage: '',
  paymentRequestId: '',
  amountPaid: 0,
  paymentDate: new Date(),
  manualPaymentFormValid: false,
  manualPaymentForm: [],
  bottomSheetModalState: false,
  customerPaymentSearch: false,
  customerPaymentFilter: {
    customerName: [],
    customerCode: '',
    pendingAmount: {
      value: '',
      key: 'lt',
    },
    paymentId: '',
    // status: ['P', 'F', 'N'],
    status: [],
    includePendingPayments: false,
  },
  reminderPayload: null,
  customerBottomSheetModalState: false,
  customers: {},
  outStandingCustomers: null,
  searchedCustomer: {},
  isAllCustomersTab: true,
  customerFilterInfo: {
    startRecord: null,
    endRecord: null,
    totalCount: null,
  },
  customerFilter: {
    customerName: [],
    routeName: [],
    customerCode: '',
    outstandingAmount: {
      value: '',
      key: 'lt',
    },
    InvoiceNumber: '',
  },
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
    updatePaymentMode(state, action: PayloadAction<PaymentMode>) {
      state.paymentMode = action.payload;
    },
    updatePaymentDate(state, action: PayloadAction<Date>) {
      state.paymentDate = action.payload;
    },
    updateFormValid(state, action: PayloadAction<boolean>) {
      state.manualPaymentFormValid = action.payload;
    },
    updateManualPaymentForm(state, action: PayloadAction<FormValue[]>) {
      state.manualPaymentForm = action.payload;
    },
    toggleBottomSheetModal(state, action: PayloadAction<boolean>) {
      state.bottomSheetModalState = action.payload;
    },
    setCustomerPaymentSearch(state, action: PayloadAction<boolean>) {
      state.customerPaymentSearch = action.payload;
    },
    customerPaymentFilterList(
      state,
      action: PayloadAction<CustomerPaymentFilter>
    ) {
      state.customerPaymentFilter = {
        ...action.payload,
        status: action.payload.includePendingPayments
          ? [...(action.payload.status ?? []), 'C']
          : action.payload.status,
      };
    },
    toggleCustomerBottomSheetModal(state, action: PayloadAction<boolean>) {
      state.customerBottomSheetModalState = action.payload;
    },
    customerFilterList(state, action: PayloadAction<CustomerPaymentFilter>) {
      state.customerFilter = action.payload;
    },
  },
});

export const paymentReducer = paymentSlice.reducer;

export const {
  addQRImage,
  updatePaymentRequestId,
  updatePaymentMode,
  updatePaymentDate,
  updateFormValid,
  updateManualPaymentForm,
  toggleBottomSheetModal,
  setCustomerPaymentSearch,
  customerPaymentFilterList,
  toggleCustomerBottomSheetModal,
  customerFilterList,
} = paymentSlice.actions;

export const getPaymentSliceState = (rootState: RootState): PaymentState =>
  rootState[PAYMENT_FEATURE_KEY];

export const getQRCodeBase64 = createSelector(
  getPaymentSliceState,
  (state) => state.qrImage
);

export const getPaymentRequestId = createSelector(
  getPaymentSliceState,
  (state) => state.paymentRequestId
);

export const getPaymentMode = createSelector(
  getPaymentSliceState,
  (state) => state.paymentMode
);
export const getPaymentDate = createSelector(
  getPaymentSliceState,
  (state) => state.paymentDate
);

export const getManualFormValid = createSelector(
  getPaymentSliceState,
  (state) => state.manualPaymentFormValid
);

export const getManualPaymentForm = createSelector(
  getPaymentSliceState,
  (state) => state.manualPaymentForm
);

export const getBottomSheetModalState = createSelector(
  getPaymentSliceState,
  (state) => state.bottomSheetModalState
);

export const getCustomerPaymentSearch = createSelector(
  getPaymentSliceState,
  (state) => state.customerPaymentSearch
);

export const getCustomerNameFilterList = createSelector(
  getPaymentSliceState,
  (state) => state.customerPaymentFilter
);

export const getCustomerFilterList = createSelector(
  getPaymentSliceState,
  (state) => state.customerFilter
);

export const getCustomerBottomSheetModalState = createSelector(
  getPaymentSliceState,
  (state) => state.customerBottomSheetModalState
);
