import { combineReducers } from '@reduxjs/toolkit';
import { Api } from '../api/root-api';
import { userSlice } from '../auth';
import { workspaceSlice } from '../workspace';

const appReducer = combineReducers({
  [Api.reducerPath]: Api.reducer,
  [userSlice.name]: userSlice.reducer,
  [workspaceSlice.name]: workspaceSlice.reducer,
});

export default appReducer;
