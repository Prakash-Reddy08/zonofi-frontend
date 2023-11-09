import { getConfigValue } from '@zonofi/shared';
import { Api } from '../api';
import {
  OtifAbsoluteOrdersDetailRequest,
  OtifAbsoluteOrdersDetailResponse,
  ReportsLoginResponse,
} from './model';
import {
  getPharmaAccessToken,
  getRefreshToken,
  updatePharmaAccessToken,
} from '../auth';
import { store } from '../root';

const base_url = getConfigValue('REPORTS_API_ENDPOINT');
const username: string = getConfigValue('REPORTS_USERNAME') || '';
const password: string = getConfigValue('REPORTS_PASSWORD') || '';

export const reportsApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    reportsLogin: builder.mutation<ReportsLoginResponse, void>({
      query: () => {
        const url = `${base_url}api/auth/login`;
        return {
          url: url,
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: new URLSearchParams({
            username: username,
            password: password,
          }).toString(),
          method: 'POST',
        };
      },
      async onQueryStarted(request, { dispatch, queryFulfilled }) {
        queryFulfilled.then((response) => {
          dispatch(updatePharmaAccessToken(response?.data?.access_token));
        });
      },
    }),
    generateOtifReport: builder.mutation<
      OtifAbsoluteOrdersDetailResponse,
      OtifAbsoluteOrdersDetailRequest
    >({
      query(arg) {
        const url = `${base_url}api/on-time-in-full/absolute-orders`;
        const accessToken = getPharmaAccessToken(store.getState());
        return {
          url: url,
          method: 'POST',
          headers: {
            authorization: `Bearer ${accessToken}`,
          },
          body: arg,
        };
      },
    }),
  }),
});

export const { useReportsLoginMutation, useGenerateOtifReportMutation } =
  reportsApi;
