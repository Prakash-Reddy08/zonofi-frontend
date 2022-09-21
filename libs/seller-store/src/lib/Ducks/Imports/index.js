import { default as importsData } from './importsSlice';
import { combineReducers } from '@reduxjs/toolkit';
// export * as importOperations from './Operations';
export { importsSlice } from './importsSlice';

export const importsReducer = combineReducers({
  imports: importsData,
});
