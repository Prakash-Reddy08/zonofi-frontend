import { combineReducers } from '@reduxjs/toolkit';
import { Api } from '../api/root-api';
import { userSlice } from '../auth';
import { workspaceSlice } from '../workspace';
import { onboardingSlice } from '../onboarding';
import { hierarchySlice } from '../hierarchy';
import { importsSlice } from '../imports';
import { tableConfigSlice } from '../table-config';
import { returnsSlice } from '../returns';
import { superAdminSlice } from '../super-admin';

const appReducer = combineReducers({
  [Api.reducerPath]: Api.reducer,
  [userSlice.name]: userSlice.reducer,
  [workspaceSlice.name]: workspaceSlice.reducer,
  [onboardingSlice.name]: onboardingSlice.reducer,
  [hierarchySlice.name]: hierarchySlice.reducer,
  [importsSlice.name]: importsSlice.reducer,
  [tableConfigSlice.name]: tableConfigSlice.reducer,
  [returnsSlice.name]: returnsSlice.reducer,
  [superAdminSlice.name]: superAdminSlice.reducer,
});

export default appReducer;
