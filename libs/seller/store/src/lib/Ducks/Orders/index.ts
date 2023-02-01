import { combineReducers } from 'redux';
import { default as ordersData } from './OrdersSlice';
export * as ordersOperations from './Operations';
export const ordersReducer = combineReducers({ orders: ordersData });
export * from './OrdersSlice';
export * from './OrdersModel';
export * from './OrdersThunk';
