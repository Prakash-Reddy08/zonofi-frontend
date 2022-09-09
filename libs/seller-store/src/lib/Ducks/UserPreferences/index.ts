import { combineReducers } from '@reduxjs/toolkit';
import { default as userPreferencesData } from './userPreferencesSlice';
export * as userPreferenceOperations from './Operations';
export * from './userPreferencesModel';
export * from './userPreferencesSlice';
export const userPreferencesReducer = combineReducers({
  userPreferences: userPreferencesData,
});
