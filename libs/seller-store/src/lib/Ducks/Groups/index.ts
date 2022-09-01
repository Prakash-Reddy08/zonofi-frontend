import {default as customerChanneslData} from './CustomerChannels/CustomerChannelSlice';
import {default as customerGroupsData} from './CustomerGroups/CustomerGroupSlice';
import {combineReducers} from '@reduxjs/toolkit';
export * as groupOperations from './Operations';

export const groupReducer = combineReducers({
  customerChanneslData,
  customerGroupsData,
});
