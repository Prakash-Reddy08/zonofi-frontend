import {default as eventsData} from './EventsSlice';
import {combineReducers} from '@reduxjs/toolkit';
export * as eventsOperations from './Operations';

export const eventsReducer = combineReducers({
  events: eventsData,
});
