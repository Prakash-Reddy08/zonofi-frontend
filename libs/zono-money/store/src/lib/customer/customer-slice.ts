import { PayloadAction, createSelector, createSlice } from '@reduxjs/toolkit';
import { CfaData, CustomerData, CustomerRootState } from './customer-modal';

export const CUSTOMER_DATA_FEATURE_KEY = 'customerData';

interface CustomerInitialState {
  selectedItemObj: CustomerData | CfaData | null;
}

const initialState: CustomerInitialState = {
  selectedItemObj: null,
};

export const customerSlice = createSlice({
  name: CUSTOMER_DATA_FEATURE_KEY,
  initialState,
  reducers: {
    updateSelectedItemObj: (
      state,
      action: PayloadAction<CustomerData | CfaData | null>
    ) => {
      state.selectedItemObj = action.payload;
    },
  },
});

export const customerReducer = customerSlice.reducer;
export const { updateSelectedItemObj } = customerSlice.actions;

export const getCustomerDataState = (
  rootState: CustomerRootState
): CustomerInitialState => rootState[CUSTOMER_DATA_FEATURE_KEY];

export const getSelectedItemObj = createSelector(
  getCustomerDataState,
  (state) => state.selectedItemObj
);
