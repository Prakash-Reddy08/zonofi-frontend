import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../root';
import { InviteDetailsRequest } from './model';

export const ADD_CUSTOMER_FEATURE_KEY = 'addCustomerData';

export interface AddCustomerState {
  customerInviteDetails: InviteDetailsRequest;
  phone: string;
}

export const initialAddCustomerState: AddCustomerState = {
  customerInviteDetails: {
    email: '',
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

export const addCustomerSlice = createSlice({
  name: ADD_CUSTOMER_FEATURE_KEY,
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

export const addCustomerReducer = addCustomerSlice.reducer;

export const { updateAddCustomerData, updateMobileNumber } =
  addCustomerSlice.actions;

export const getAddCustomerSliceState = (
  rootState: RootState
): AddCustomerState => rootState[ADD_CUSTOMER_FEATURE_KEY];

export const getAddCustomerData = createSelector(
  getAddCustomerSliceState,
  (state) => state.customerInviteDetails
);

export const getMobileNumber = createSelector(
  getAddCustomerSliceState,
  (state) => state.phone
);
