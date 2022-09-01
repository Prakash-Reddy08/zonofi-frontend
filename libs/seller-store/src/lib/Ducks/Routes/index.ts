import { combineReducers } from '@reduxjs/toolkit';
import { default as routesData } from './RoutesSlice';
export const routesReducer = combineReducers({
  routes: routesData,
});
