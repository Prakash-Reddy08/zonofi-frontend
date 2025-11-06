import { RootState } from '../root/ReduxStore.store';
import { FieldOpsCustomerListData } from './field-ops-model';
import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';

export const FIELD_OPS_FEATURE_KEY = 'fieldOpsSlice';

export interface FieldOpsInitialState {
  fieldOpsCustomerList: FieldOpsCustomerListData[];
}

export const initialFieldOpsInviteState: FieldOpsInitialState = {
  fieldOpsCustomerList: [],
};
export const fieldOpsSlice = createSlice({
  name: FIELD_OPS_FEATURE_KEY,
  initialState: initialFieldOpsInviteState,
  reducers: {
    updateFieldOpsCustomerList: (
      state,
      action: PayloadAction<FieldOpsCustomerListData[]>
    ) => {
      state.fieldOpsCustomerList = action.payload;
    },
  },
});

export const fieldOpsReducer = fieldOpsSlice.reducer;

export const { updateFieldOpsCustomerList } = fieldOpsSlice.actions;

export const getFieldOpsState = (rootState: RootState): FieldOpsInitialState =>
  rootState[FIELD_OPS_FEATURE_KEY];

export const getFieldOpsCustomeList = createSelector(
  getFieldOpsState,
  (state) => state.fieldOpsCustomerList
);
