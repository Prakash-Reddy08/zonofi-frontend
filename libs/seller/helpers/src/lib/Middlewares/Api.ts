import axios from 'axios';

// removed seller store

// import {
//   userOperations,
//   dispatch,
//   authenticationTokenOperations,
// } from '@zonofi/seller-store';
import { envConfig, createUUID } from '../../lib';
// import { createUUID } from '../createUUID';
//TO-DO
// import { AlertMessage } from '@zonofi/seller-components';

const API_ENDPOINT = envConfig.getConfigValue('API_ENDPOINT');
const API_ENDPOINT_INTEGRATION = envConfig.getConfigValue(
  'API_ENDPOINT_INTEGRATION'
);
const isTokenRefreshing = false;
const requestQueue = [];

function buildHeadersInstance() {
  // const tokens = authenticationTokenOperations.getAllTokens();
  // let token = tokens.token;
  // const user = userOperations.getUser();
  // const workspaceId = user?.workspaceId;
  // if (!token) {
  //   token = user?.token;
  //   dispatch(
  //     authenticationTokenOperations.writeAuthenticationTokenData({
  //       param: 'token',
  //       value: token,
  //     })
  //   );
  //   dispatch(
  //     authenticationTokenOperations.writeAuthenticationTokenData({
  //       param: 'refreshToken',
  //       value: user?.refreshToken,
  //     })
  //   );
  // }
  // if (token) {
  //   return {
  //     Accept: 'application/json',
  //     'Content-Type': 'application/json',
  //     Authorization: `Bearer ${token}`,
  //     requestid: createUUID(),
  //     workspaceId: workspaceId,
  //   };
  // }
  return '';
}

const Api = axios.create({
  baseURL: `${API_ENDPOINT}`,
});

// request header
// Api.interceptors.request.use(
//   //@ts-ignore
//   (config) => {
//     const headers = buildHeadersInstance();
//     config.headers = {
//       ...config.headers,
//       ...headers,
//     };
//     //@ts-ignore
//     const module = config.headers.module;
//     config.baseURL =
//       module === 'integration' ? API_ENDPOINT_INTEGRATION : API_ENDPOINT;
//     //@ts-ignore
//     if (config.token) {
//       //@ts-ignore
//       config.headers.Authorization = `Bearer ${config.token}`;
//     }
//     if (isTokenRefreshing) {
//       if (config.url === 'regenerate/token') {
//         //@ts-ignore
//         delete config.headers.Authorization;
//         return config;
//       } else {
//         requestQueue.push(config);
//       }
//     } else {
//       return config;
//     }
//     return '';
//   },
//   (error) => {
//     return Promise.reject(error);
//   }
// );

// response parse
Api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response) {
      // const originalRequest = error.config;
      // if (error.response.status === 401) {
      //   const tokens = authenticationTokenOperations.getAllTokens();
      //   if (!isTokenRefreshing) {
      //     if (!tokens?.refreshToken) {
      //       dispatch(userOperations.logout());
      //     } else {
      //       isTokenRefreshing = true;
      //       //@ts-ignore
      //       return Api.post('regenerate/token', tokens).then((res) => {
      //         if (res.status === 200) {
      //           dispatch(
      //             authenticationTokenOperations.writeAuthenticationTokenData({
      //               param: 'token',
      //               value: res.data.token,
      //             })
      //           );
      //           dispatch(
      //             authenticationTokenOperations.writeAuthenticationTokenData({
      //               param: 'refreshToken',
      //               value: res.data.refreshToken,
      //             })
      //           );
      //           for (const req of requestQueue) {
      //             Api(req);
      //           }
      //           isTokenRefreshing = false;
      //           return Api(originalRequest);
      //         } else if (res?.status === 401) {
      //           dispatch(userOperations.logout());
      //           //@ts-ignore
      //           // if (res?.message?.includes('Error verifying refreshToken')) {
      //           //   AlertMessage('ERROR', 'Session expired, please relogin');
      //           // } else {
      //           //   AlertMessage(
      //           //     'ERROR',
      //           //     'Too many active sessions found. Please relogin'
      //           //   );
      //           // }
      //         } else if (res.status === 422 || !tokens.refreshToken) {
      //           dispatch(userOperations.logout());
      //         }
      //         isTokenRefreshing = false;
      //       });
      //     }
      //   }
      // }
      // return error.response;
      return null
    } else {
      return Promise.reject(error);
    }
  }
);

export const IntegrationApi = async (config) => {
  // const user = userOperations.getUser();

  // await dispatch(
  //   invoicesOperations.getAuthorizationToken({ workspaceId: user.workspaceId }),
  // );

  // const userWithToken = userOperations.getUser();
  // console.log('Integration token111', userWithToken);
  // const { url, method, data } = config;
  // const request = {
  //   method: method,
  //   data: data,
  //   url: API_ENDPOINT_INTEGRATION + url,
  //   headers: {
  //     authorizationToken: userWithToken.integrationToken,
  //   },
  // };
  // return await axios(request);
};

export default Api;
