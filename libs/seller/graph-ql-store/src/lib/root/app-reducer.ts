import { combineReducers } from '@reduxjs/toolkit';
import { Api } from '../api/root-api';

const appReducer = combineReducers({
  [Api.reducerPath]: Api.reducer,
});

export default appReducer;
