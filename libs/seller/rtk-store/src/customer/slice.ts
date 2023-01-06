import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../root';
import { InviteDetailsRequest } from './model';

export const CUSTOMER_FEATURE_KEY = 'customerData';

export interface CustomerState {
  customerInviteDetails: InviteDetailsRequest;
  phone: string;
}

export const initialAddCustomerState: CustomerState = {
  customerInviteDetails: {
    name: '',
    gstin: '',
    businessPAN: '',
    distributorCode: '',
    companyName: '',
    physicalAddress: {
      address1: '',
      address2: '',
    },
    postalCode: '',
    stateId: '',
    countryId: '',
    cityName: '',
  },
  phone: '',
};

export const customerSlice = createSlice({
  name: CUSTOMER_FEATURE_KEY,
  initialState: initialAddCustomerState,
  reducers: {
    updateAddCustomerData(state, action: PayloadAction<InviteDetailsRequest>) {
      state.customerInviteDetails = action.payload;
    },
    updateMobileNumber(state, action: PayloadAction<string>) {
      state.phone = action.payload;
    },
  },
});

export const addCustomerReducer = customerSlice.reducer;

export const { updateAddCustomerData, updateMobileNumber } =
  customerSlice.actions;

export const getCustomerSliceState = (rootState: RootState): CustomerState =>
  rootState[CUSTOMER_FEATURE_KEY];

export const getAddCustomerData = createSelector(
  getCustomerSliceState,
  (state) => state.customerInviteDetails
);

export const getMobileNumber = createSelector(
  getCustomerSliceState,
  (state) => state.phone
);
