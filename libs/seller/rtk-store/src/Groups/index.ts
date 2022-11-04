import { combineReducers } from '@reduxjs/toolkit';
import { customerChannelsData } from './CustomerChannels';
import { customerGroupsData } from './CustomerGroups';
export * as groupOperations from './Operations';
export * from './CustomerChannels/CustomerChannelSlice';
export * from './CustomerGroups/CustomerGroupSlice';

export const groupReducer = combineReducers({
  customerChannelsData,
  customerGroupsData,
});
