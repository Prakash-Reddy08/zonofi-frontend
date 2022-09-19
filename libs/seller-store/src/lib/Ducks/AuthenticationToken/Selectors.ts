import { store } from '../../root/ReduxStore';

export const getAllTokens = (
  _authenticationTokenData: any = store.getState()?.authenticationTokenData
    ?.authenticationToken
) => {
  console.log(store.getState(), 'AUTHENTICATION')
  return {
    token: _authenticationTokenData?.token,
    refreshToken: _authenticationTokenData?.refreshToken,
    role: _authenticationTokenData?.role
  };
};
