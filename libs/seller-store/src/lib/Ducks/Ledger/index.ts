import { default as ledgerData } from './LedgerSlice';
import { combineReducers } from '@reduxjs/toolkit';
// export * as ledgerOperations from './Operations';

export const ledgerReducer = combineReducers({
  ledger: ledgerData,
});
