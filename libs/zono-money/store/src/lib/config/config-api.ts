import { zonoApi } from '../api';
import { ConfigDetailsRequest, ConfigDetailsResponse } from './config-model';

export const configApi = zonoApi.injectEndpoints({
  endpoints: (builder) => ({
    getConfigDetails: builder.mutation<
      ConfigDetailsResponse,
      ConfigDetailsRequest
    >({
      query(arg) {
        return {
          url: `configsettings/config`,
          params: { ...arg, random: Math.random() },
          method: 'GET',
        };
      },
    }),
  }),
});

export const { useGetConfigDetailsMutation } = configApi;
