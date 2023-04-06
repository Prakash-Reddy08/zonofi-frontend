import axios from 'axios';
import { urlRetryCount, userOperations, userPreferenceOperations} from '../Ducks';
import { dispatch , store} from '../root/root';
import { authenticationTokenOperations } from '../Ducks';
import { envConfig, createUUID } from '@zonofi/seller-utilities';
import moment from 'moment';
import {Strings} from '@zonofi/shared';
// import { AlertMessage } from '@zonofi/shared';

const API_ENDPOINT = envConfig.getConfigValue('API_ENDPOINT');
const API_ENDPOINT_INTEGRATION = envConfig.getConfigValue(
  'API_ENDPOINT_INTEGRATION'
);
let isTokenRefreshing = false;
const MAX_FAILED_REQUESTS = 5;
const requestQueue = [];

function buildHeadersInstance() {
  const tokens = authenticationTokenOperations.getAllTokens();
  let token = tokens.token;
  const user = userOperations.getUser();
  const workspaceId = user?.workspaceId;
  if (!token) {
    token = user?.token;
    dispatch(
      authenticationTokenOperations.writeAuthenticationTokenData({
        param: 'token',
        value: token,
      })
    );
    dispatch(
      authenticationTokenOperations.writeAuthenticationTokenData({
        param: 'refreshToken',
        value: user?.refreshToken,
      })
    );
  }
  if (token) {
    return {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      requestid: createUUID(),
      workspaceId: workspaceId,
    };
  }
  return '';
}

const Api = axios.create({
  baseURL: `${API_ENDPOINT}`,
});

// request header
Api.interceptors.request.use(
  //@ts-ignore
  (config) => {
    const headers = buildHeadersInstance();
    config.headers = {
      ...config.headers,
      ...headers,
    };
    //@ts-ignore
    const module = config.headers.module;
    config.baseURL =
      module === 'integration' ? API_ENDPOINT_INTEGRATION : API_ENDPOINT;
    //@ts-ignore
    if (config.token) {
      //@ts-ignore
      config.headers.Authorization = `Bearer ${config.token}`;
    }
    if (isTokenRefreshing) {
      if (config.url === 'regenerate/token') {
        //@ts-ignore
        delete config.headers.Authorization;
        return config;
      } else {
        requestQueue.push(config);
      }
    } else {
      return config;
    }
    return '';
  },
  (error) => {
    return Promise.reject(error);
  }
);

// response parse
Api.interceptors.response.use(
  (response) => {
    const cache = userPreferenceOperations.getUrlRetryCountList(store.getState());
    const errorIndex : number= cache?.findIndex(errorLog => errorLog.url === response.config.baseURL + response.config.url);
    if(errorIndex !== -1 && errorIndex !== undefined){
    cache[errorIndex].retry = 0;
    cache[errorIndex].firstErrorTime = 0;
    dispatch(userPreferenceOperations.updateUrlRetryCountList(cache));   
    }
    return response;
  },
  (error) => {
    if (error.response) {
      const cache = userPreferenceOperations.getUrlRetryCountList(store.getState());
      const originalRequest = error.config;
      const errorStored : urlRetryCount = cache?.find(errorLog => errorLog.url === error.request.responseURL) || {url: error.request.responseURL, retry: 0, firstErrorTime: moment().valueOf()};
      const retryCount = errorStored?.retry || 0;
      console.log(retryCount, 'retryCount');
      const firstErrorTime = errorStored?.firstErrorTime || moment().valueOf();
      const minErrorTime = moment().subtract(parseInt(Strings.TimeoutInMins),'minutes').valueOf();
      if (error.response.status === 401 && retryCount < MAX_FAILED_REQUESTS && firstErrorTime >= minErrorTime) {
        const tokens = authenticationTokenOperations.getAllTokens();
        if (
          !isTokenRefreshing &&
          !error.request.responseURL.includes('generateTokenonBehalf')
        ) {
          if (!tokens.refreshToken) {
            dispatch(userOperations.logout());
          } else {
            isTokenRefreshing = true;
            //@ts-ignore
            return Api.post('regenerate/token', tokens).then((res) => {
              if (res.status === 200) {
                // let failedRequestCount =
                //   cache.get(error.request.responseURL) || 1;
                // cache.set(error.request.responseURL, ++failedRequestCount);
                errorStored.retry = retryCount + 1;
                const errorIndex : number= cache?.findIndex(errorLog => errorLog.url === error.request.responseURL);
                errorIndex !== -1 && errorIndex !== undefined ? cache[errorIndex].retry = retryCount + 1 : cache.push(errorStored); 
                dispatch(userPreferenceOperations.updateUrlRetryCountList(cache));  

                dispatch(
                  authenticationTokenOperations.writeAuthenticationTokenData({
                    param: 'token',
                    value: res.data.token,
                  })
                );
                dispatch(
                  authenticationTokenOperations.writeAuthenticationTokenData({
                    param: 'refreshToken',
                    value: res.data.refreshToken,
                  })
                );
                for (const req of requestQueue) {
                  Api(req);
                }
                isTokenRefreshing = false;
                return Api(originalRequest);
              } else if (res?.status === 401) {
                dispatch(userOperations.logout());
                //@ts-ignore
                //TO-DO
                // if (res?.message?.includes('Error verifying refreshToken')) {
                //   AlertMessage('ERROR', 'Session expired, please relogin');
                // } else {
                //   AlertMessage(
                //     'ERROR',
                //     'Too many active sessions found. Please relogin'
                //   );
                // }
              } else if (res.status === 422 || !tokens.refreshToken) {
                dispatch(userOperations.logout());
              }
              isTokenRefreshing = false;
            });
          }
        }
      }
      return error.response;
    } else {
      return Promise.reject(error);
    }
  }
);

export const IntegrationApi = async (config) => {
  const user = userOperations.getUser();

  // await dispatch(
  //   invoicesOperations.getAuthorizationToken({ workspaceId: user.workspaceId }),
  // );

  const userWithToken = userOperations.getUser();
  console.log('Integration token111', userWithToken);
  const { url, method, data } = config;
  const request = {
    method: method,
    data: data,
    url: API_ENDPOINT_INTEGRATION + url,
    headers: {
      authorizationToken: userWithToken.integrationToken,
    },
  };
  return await axios(request);
};

export default Api;
