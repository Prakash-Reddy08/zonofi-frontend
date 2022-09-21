import { default as ekycData } from './EkycSlice';
import { combineReducers } from '@reduxjs/toolkit';
// export * as ekycOperations from './Operations';

export const ekycReducer = combineReducers({
  ekyc: ekycData,
});
