import { combineReducers } from '@reduxjs/toolkit';
import { default as claimsData } from './ClaimsSlice';
export * as claimsOperations from './Operations';

export const claimsReducer = combineReducers({
  claims: claimsData,
});
