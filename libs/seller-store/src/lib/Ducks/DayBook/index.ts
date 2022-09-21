import { combineReducers } from '@reduxjs/toolkit';
import { default as dayBookData } from './DayBookSlice';
// export * as dayBookOperations from './Operations';
export * from './DayBookSlice';
export * from './DayBookModel';

export const dayBookReducer = combineReducers({
  reports: dayBookData,
});
