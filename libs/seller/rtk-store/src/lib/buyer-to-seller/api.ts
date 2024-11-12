import { Api } from '../api/root-api';
import {
  BuyerToSellerApiRequest,
  BuyerToSellerApiResponse,
  ValidateGstInRequest,
  ValidateGstInResponse,
} from './model';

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
    buyerToSellerApi: builder.mutation<
      BuyerToSellerApiResponse,
      BuyerToSellerApiRequest
    >({
      query(payload: BuyerToSellerApiRequest) {
        const { sellerWorkspaceId } = payload;
        return {
          url: `hub/orgs/api/app-subscriptions/buyer-seller/workspace?sellerWorkspaceId=${sellerWorkspaceId}`,
          method: 'POST',
        };
      },
    }),
  }),
});

export const { useLazyValidateGstInQuery, useBuyerToSellerApiMutation } =
  buyerToSellerApi;
