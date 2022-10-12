import { default as settlementsData } from './SettlementSlice';
import {combineReducers} from '@reduxjs/toolkit';
export * as settlementOperations from './Operations';

export const settlementsReducers = combineReducers({
    settlements: settlementsData,
});
