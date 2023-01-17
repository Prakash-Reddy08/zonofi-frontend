import { combineReducers } from '@reduxjs/toolkit';
import { default as productData } from './ProductsSlice';
export * as productsOperations from './Operations';
export * from './ProductsSlice';
export * from './ProductsModel';
export * from './ProductsThunk';
export const productsReducer = combineReducers({
  products: productData,
});
