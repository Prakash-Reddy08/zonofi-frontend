import { default as onBoardingData } from './OnboardingSlice';
import { combineReducers } from '@reduxjs/toolkit';
// export * as onBoardingOperations from './Operations';
export { onBoardingSlice } from './OnboardingSlice';

export const onBoardingReducer = combineReducers({
  invites: onBoardingData,
});
