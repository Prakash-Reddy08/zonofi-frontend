import axios, { AxiosInstance, AxiosResponse, AxiosRequestConfig } from 'axios';
import {
  getCustomerToken,
  getWorkspaceId,
  getIsLoggedInOnBehalf,
  getLoggedInOnBehalfWorkspaceId,
  store,
  onRefreshToken,
  logOut,
  dispatch,
  getCustomerRefreshToken,
} from '@zonofi/simulator-store';
import { getConfigValue } from '@zonofi/simulator-common';

interface RefreshTokenResponse {
  refreshToken: string;
  token: string;
}

const createAxiosWithAuth = (): AxiosInstance => {
  const axiosInstance = axios.create();

  axiosInstance.interceptors.request.use(
    (config: AxiosRequestConfig) => {
      const token = getCustomerToken(store.getState());
      if (token) {
        const headers = config.headers || {};
        if (!headers.Authorization) {
          headers.Authorization = `Bearer ${token}`;
        }
        config.headers = headers;
      }
      return config;
    },
    (error) => Promise.reject(error)
  );

  axiosInstance.interceptors.response.use(
    (response: AxiosResponse) => response,
    async (error) => {
      const originalRequest = error.config;

      if (error.response?.status === 401 && !originalRequest._retry) {
        originalRequest._retry = true;

        try {
          const refreshToken = getCustomerRefreshToken(store.getState());
          const accessToken = getCustomerToken(store.getState());
          const workspaceId = getWorkspaceId(store.getState());
          const isLoggedInOnBehalf = getIsLoggedInOnBehalf(store.getState());
          const loggedInOnBehalfWorkspaceId = getLoggedInOnBehalfWorkspaceId(
            store.getState()
          );

          const refreshUrl = isLoggedInOnBehalf
            ? 'regenerate/supportToken'
            : 'regenerate/token';

          const baseUrl = getConfigValue('API_ENDPOINT');

          const refreshResponse = await axios.post(`${baseUrl}${refreshUrl}`, {
            refreshToken: refreshToken,
            token: accessToken,
            workspaceId: isLoggedInOnBehalf
              ? loggedInOnBehalfWorkspaceId
              : workspaceId,
          });

          if (refreshResponse.data) {
            const tokens: RefreshTokenResponse = refreshResponse.data;
            dispatch(onRefreshToken(tokens));

            originalRequest.headers.Authorization = `Bearer ${tokens.token}`;

            return axiosInstance(originalRequest);
          }
        } catch (refreshError) {
          dispatch(logOut());
          return Promise.reject(refreshError);
        }
      }

      return Promise.reject(error);
    }
  );

  return axiosInstance;
};

export const axiosWithAuth = createAxiosWithAuth();
