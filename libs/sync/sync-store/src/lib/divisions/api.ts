import { Api } from '../api';
import { DivisionResponse, DivisionRequest } from './model';
import { getQueryParams } from '@zonofi/common';

export const divisionApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getAllDivisions: builder.query<DivisionResponse, DivisionRequest>({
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
          url: `hub/orgs/api/division?workspaceId=${workspaceId}&sellerWorkspaceId=${workspaceId}&includeHeadDivision=true&pageNo=${pageNo}&pageSize=${pageSize}&sortDirection=${sortDirection}&${queryParams}`,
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

export const { useLazyGetAllDivisionsQuery, useGetAllDivisionsQuery } =
  divisionApi;
