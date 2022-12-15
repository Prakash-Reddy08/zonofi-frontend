// import axios from 'axios';

// import { getConfigValue } from '@zonofi/shared';
// import { getToken } from '../auth';
// import { store } from '../root';
// import { getWorkspaceId } from '../workspace';
import _ from 'lodash';

// const API_ENDPOINT = getConfigValue('API_ENDPOINT');
// const API_ENDPOINT_INTEGRATION = getConfigValue('API_ENDPOINT_INTEGRATION');

// function buildHeadersInstance() {
//   const workspaceId = getWorkspaceId(store.getState());
//   const token = getToken(store.getState());

//   if (token) {
//     return {
//       Accept: 'application/json',
//       'Content-Type': 'application/json',
//       Authorization: `Bearer ${token}`,
//       requestid: _.uniqueId(),
//       workspaceId: workspaceId,
//     };
//   }
//   return '';
// }

// export const axiosApi = axios.create({
//   baseURL: `${API_ENDPOINT}`,
// });

// // request header
// axiosApi.interceptors.request.use(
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
//     return config;
//   },
//   (error) => {
//     return Promise.reject(error);
//   }
// );

// // response parse
// axiosApi.interceptors.response.use(
//   (response) => {
//     return response;
//   },
//   (error) => {
//     if (error.response) {
//       return error.response;
//     } else {
//       return Promise.reject(error);
//     }
//   }
// );
