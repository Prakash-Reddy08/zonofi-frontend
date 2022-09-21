import { customerChanneslData } from './CustomerChannels';
import { customerGroupsData } from './CustomerGroups';
import { combineReducers } from '@reduxjs/toolkit';
// export * as groupOperations from './Operations';

export const groupReducer = combineReducers({
  customerChanneslData,
  customerGroupsData,
});
