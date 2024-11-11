import { Api } from '../api/root-api';
import { ValidateGstInRequest, ValidateGstInResponse } from './model';

export const buyerToSellerApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    validateGstIn: builder.query<ValidateGstInResponse, ValidateGstInRequest>({
      query(payload: ValidateGstInRequest) {
        const { gstNumber, sellerWorkspaceId } = payload;
        return {
          url: `/hub/orgs/api/validate/gst/${gstNumber}?sellerWorkspaceId=${sellerWorkspaceId}`,
          method: 'GET',
        };
      },
    }),
  }),
});

export const { useLazyValidateGstInQuery } = buyerToSellerApi;
