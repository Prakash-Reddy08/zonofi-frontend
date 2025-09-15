import { createSelector } from '@reduxjs/toolkit';
import { RootState } from '../root/store';
import { USERAUTH_FEATURE_KEY } from './slice';

const selectUserAuthState = (state: RootState) => state[USERAUTH_FEATURE_KEY];

export const getToken = createSelector(
  [selectUserAuthState],
  (userAuth) => userAuth.token
);

export const getRefreshToken = createSelector(
  [selectUserAuthState],
  (userAuth) => userAuth.refreshToken
);

export const getUser = createSelector(
  [selectUserAuthState],
  (userAuth) => userAuth.userData
);

export const getIsAuthenticated = createSelector(
  [selectUserAuthState],
  (userAuth) => userAuth.isAuthenticated
);

export const getIsInvite = createSelector(
  [selectUserAuthState],
  (userAuth) => userAuth.isInvite
);

export const getWorkspaceId = createSelector(
  [selectUserAuthState],
  (userAuth) => userAuth.userData.workspaceId
);

export const getIsLoggedInOnBehalf = createSelector(
  [selectUserAuthState],
  (userAuth) => userAuth.userData.loggedInOnBehalfData.isLoggedInOnBehalf
);

export const getLoggedInOnBehalfWorkspaceId = createSelector(
  [selectUserAuthState],
  (userAuth) => userAuth.userData.loggedInOnBehalfData.workspaceId
);
