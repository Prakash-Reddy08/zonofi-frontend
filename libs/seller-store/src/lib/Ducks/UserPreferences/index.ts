import { combineReducers } from '@reduxjs/toolkit';
import { default as userPreferencesData } from './userPreferencesSlice';
// export * as userPreferenceOperations from './Operations';
export * from './userPreferencesSlice';
export * from './userPreferencesModel';
export const userPreferencesReducer = combineReducers({
  userPreferences: userPreferencesData,
});
