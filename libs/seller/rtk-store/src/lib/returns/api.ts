import { Api } from '../api';
import {
  BatchSearchRequest,
  BatchSearchResponse,
  CreateReturnRequest,
  Return,
} from './model';

export const returnsApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    batchSearch: builder.mutation<BatchSearchResponse[], BatchSearchRequest>({
      query(arg) {
        const { sellerWorkspace, ...body } = arg;
        return {
          url: `claims/batch/${sellerWorkspace}/search/`,
          body: body,
          method: 'POST',
        };
      },
    }),
    createReturn: builder.mutation<Return, CreateReturnRequest>({
      query(arg) {
        const { sellerWorkspace, ...body } = arg;
        return {
          url: `claims/return-orders/${sellerWorkspace}`,
          body: body,
          method: 'POST',
        };
      },
    }),
  }),
});

export const { useBatchSearchMutation, useCreateReturnMutation } = returnsApi;
