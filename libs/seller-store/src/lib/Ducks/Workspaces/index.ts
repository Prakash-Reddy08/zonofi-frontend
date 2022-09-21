import { default as workspacesData } from './WorkspacesSlice';
import { combineReducers } from '@reduxjs/toolkit';
// export * as workspacesOperations from './Operations';
export * from './Types';
export const workspacesReducer = combineReducers({
  workspaces: workspacesData,
});
