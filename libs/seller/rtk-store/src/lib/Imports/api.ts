/* eslint-disable @nrwl/nx/enforce-module-boundaries */
import { getConfigValue } from '@zonofi/shared';
import { Api } from '../../lib';
import { BatchesListRequest, BatchesListResponse } from './model';

export const importsApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getBatchesList: builder.query<BatchesListResponse, BatchesListRequest>({
      query(params: BatchesListRequest) {
        return {
          url: `${getConfigValue('API_ENDPOINT_INTEGRATION')}api/batches/list`,
          method: 'GET',
          params: params,
        };
      },
    }),
  }),
  overrideExisting: true,
});
export const { useGetBatchesListQuery, useLazyGetBatchesListQuery } =
  importsApi;
