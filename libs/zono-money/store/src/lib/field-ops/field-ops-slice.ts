import { RootState } from '../root/root-types';
import {
  FieldOpsCustomerListData,
  NonPeriodicBeatPlanInfoResponse,
} from './field-ops-model';
import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';

export const FIELD_OPS_FEATURE_KEY = 'fieldOpsSlice';

export interface FieldOpsInitialState {
  fieldOpsCustomerList: FieldOpsCustomerListData[];
  nonPeriodicBeatPlanInfo: NonPeriodicBeatPlanInfoResponse | undefined;
}

export const initialFieldOpsInviteState: FieldOpsInitialState = {
  fieldOpsCustomerList: [],
  nonPeriodicBeatPlanInfo: undefined,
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
    updateNonPeriodicBeatPlanInfo: (
      state,
      action: PayloadAction<NonPeriodicBeatPlanInfoResponse | undefined>
    ) => {
      state.nonPeriodicBeatPlanInfo = action.payload;
    },
  },
});

export const fieldOpsReducer = fieldOpsSlice.reducer;

export const { updateFieldOpsCustomerList, updateNonPeriodicBeatPlanInfo } =
  fieldOpsSlice.actions;

export const getFieldOpsState = (rootState: RootState): FieldOpsInitialState =>
  rootState[FIELD_OPS_FEATURE_KEY];

export const getFieldOpsCustomeList = createSelector(
  getFieldOpsState,
  (state) => state.fieldOpsCustomerList
);

export const getNonPeriodicBeatPlanInfo = createSelector(
  getFieldOpsState,
  (state) => state.nonPeriodicBeatPlanInfo
);
