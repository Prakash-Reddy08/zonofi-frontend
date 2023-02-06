import { RootState } from '../../root/ReduxStore';
import { store } from '../../root/root';
import { createSelector } from '@reduxjs/toolkit';

export const getAllTokens = (
  _authenticationTokenData: any = store.getState()?.authenticationTokenData
    ?.authenticationToken
) => {
  return {
    token: _authenticationTokenData?.token,
    refreshToken: _authenticationTokenData?.refreshToken,
    role: _authenticationTokenData?.role,
  };
};

export const getTokens = createSelector(
  (state: RootState) => state?.authenticationTokenData?.authenticationToken,
  (authenticationTokenData: any) => {
    return {
      token: authenticationTokenData?.token,
      refreshToken: authenticationTokenData?.refreshToken,
      role: authenticationTokenData?.role,
    };
  }
);
