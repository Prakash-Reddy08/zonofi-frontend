import { default as hierarchyData } from './HierarchySlice';
import { combineReducers } from '@reduxjs/toolkit';
// export * as hierarchyOperations from './Operations';

export const hierarchyReducer = combineReducers({
  hierarchy: hierarchyData,
});
