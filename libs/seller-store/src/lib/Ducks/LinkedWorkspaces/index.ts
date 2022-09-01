import {default as linkedWorkspacesData} from './LinkedWorkspacesSlice';
import {combineReducers} from '@reduxjs/toolkit';
export * as linkedWorkspacesOperations from './Operations';

export const linkedWorkspacesReducer = combineReducers({
  linkedWorkspaces: linkedWorkspacesData,
});
