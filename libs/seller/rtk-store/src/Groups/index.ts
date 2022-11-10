import { combineReducers } from '@reduxjs/toolkit';
import { customerChannelsData } from './CustomerChannels';
import { customerGroupsData } from './CustomerGroups';
export * as groupOperations from './Operations';
export * from './CustomerChannels/CustomerChannelSlice';
export * from './CustomerGroups/CustomerGroupSlice';
export * from './CustomerChannels/api';
export * from './CustomerChannels/Selectors';

export const groupReducer = combineReducers({
  customerChannelsData,
  customerGroupsData,
});
