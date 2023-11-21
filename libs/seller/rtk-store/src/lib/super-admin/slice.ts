import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { GetWorkspaceRolesResponse } from '../auth';
import { RootState } from '../root';
import { superAdminApi } from './api';

export const SUPER_ADMIN_FEATURE_KEY = 'supeAdmin';

export interface SuperAdminState {
  rolesList: GetWorkspaceRolesResponse;
}

export const initialSuperAdminState: SuperAdminState = {
  rolesList: { roles: [] },
};

export const superAdminSlice = createSlice({
  name: SUPER_ADMIN_FEATURE_KEY,
  initialState: initialSuperAdminState,
  reducers: {
    onGetWorkspaceRolesSuccess(
      state,
      action: PayloadAction<GetWorkspaceRolesResponse>
    ) {
      state.rolesList = action?.payload;
    },
    updateWorkspaceRoles(
      state,
      action: PayloadAction<GetWorkspaceRolesResponse>
    ) {
      state.rolesList = action?.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(
      superAdminApi.endpoints.getWorkspaceRolesList.matchFulfilled,
      (state, action) => {
        superAdminSlice.caseReducers.onGetWorkspaceRolesSuccess(state, action);
      }
    );
  },
});

export const superAdminReducer = superAdminSlice.reducer;

export const { updateWorkspaceRoles } = superAdminSlice.actions;

export const getSuperAdminState = (rootState: RootState): SuperAdminState =>
  rootState[SUPER_ADMIN_FEATURE_KEY];

export const getRolesList = createSelector(
  getSuperAdminState,
  (state) => state?.rolesList
);
