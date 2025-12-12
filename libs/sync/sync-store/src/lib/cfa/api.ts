import { Api } from '../api';
import { CfaResponse, CfaRequest } from './model';
import { getQueryParams } from '@zonofi/common';

export const cfaApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getAllLocations: builder.query<CfaResponse, CfaRequest>({
      query(arg) {
        const {
          workspaceId,
          isNoCache,
          pageNo = 1,
          pageSize = 20,
          sortDirection = 'ASC',
          ...params
        } = arg;
        const queryParams = getQueryParams(params);
        return {
          url: `hub/orgs/api/cfa?sellerWorkspaceId=${workspaceId}&pageNo=${pageNo}&pageSize=${pageSize}&sortDirection=${sortDirection}&${queryParams}`,
          method: 'GET',
          ...(isNoCache
            ? {
                headers: {
                  'Cache-control': 'no-cache',
                },
              }
            : {}),
        };
      },
    }),
  }),
});

export const { useLazyGetAllLocationsQuery, useGetAllLocationsQuery } = cfaApi;
