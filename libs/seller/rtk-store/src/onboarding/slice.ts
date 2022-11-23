import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../root';

const ONBOARDING_FEATURE_KEY = 'onboardingData';

export interface OnboardingState {
  firmName: string;
  firmAddress: string;
}

export const initialOnboardingState: OnboardingState = {
  firmName: '',
  firmAddress: '',
};

export const onboardingSlice = createSlice({
  name: ONBOARDING_FEATURE_KEY,
  initialState: initialOnboardingState,
  reducers: {
    updateFirmName(state, action: PayloadAction<string>) {
      state.firmName = action.payload;
    },
    updateFirmAddress(state, action: PayloadAction<string>) {
      state.firmAddress = action.payload;
    },
  },
});

export const onboardingReducer = onboardingSlice.reducer;

export const { updateFirmName, updateFirmAddress } = onboardingSlice.actions;

export const getOnboardingSliceState = (
  rootState: RootState
): OnboardingState => rootState[ONBOARDING_FEATURE_KEY];

export const getFirmName = createSelector(
  getOnboardingSliceState,
  (state) => state.firmName
);

export const getFirmAddress = createSelector(
  getOnboardingSliceState,
  (state) => state.firmAddress
);
