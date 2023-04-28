import { Api } from '../api';
import {ConfigSummaryRequest} from './model';

export const configApi = Api.injectEndpoints({
    endpoints: (builder) => ({
      getConfigSummary: builder.query<
        string,
        ConfigSummaryRequest
      >({
        query(arg) {
          return {
            url: `configsettings/config/summary`,
            params: arg,
            method: 'GET',
          };
        },
      }),
    }),
  });

  export const {
    useGetConfigSummaryQuery,
    useLazyGetConfigSummaryQuery,
  } = configApi