import { store } from '../../root/root';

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
