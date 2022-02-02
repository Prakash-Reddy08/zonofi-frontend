import { combineReducers } from '@reduxjs/toolkit';
import { zonoApi } from '../api';

const appReducer = combineReducers({
  [zonoApi.reducerPath]: zonoApi.reducer,
});

export default appReducer;
