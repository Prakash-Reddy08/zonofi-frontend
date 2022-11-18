import { default as sessionData } from './SessionSlice';
import { combineReducers } from '@reduxjs/toolkit';
export { writeSessionData } from './SessionSlice';
export { getAllSessionData } from './Selectors';
export { sendFcmToServer, sendLoginInfoToServer } from './SessionThunk';

export const sessionReducer = combineReducers({
  session: sessionData,
});
