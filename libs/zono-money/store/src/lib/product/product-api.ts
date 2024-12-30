import { zonoApi } from '../api';
import {
  ProductListResponse,
  ProductsRequestBody,
  ProductsRequestParams,
} from './product-model';

export const ProductApi = zonoApi.injectEndpoints({
  endpoints: (builder) => ({
    getProducts: builder.mutation<
      ProductListResponse,
      {
        params: ProductsRequestParams;
        workspaceId: string;
        body: ProductsRequestBody;
      }
    >({
      query: (args) => ({
        url: `hub/commerce-v2/products/search/customer/${args.workspaceId}?sellerWorkspaceId=${args.workspaceId}`,
        method: 'POST',
        body: args.body,
        params: args.params,
      }),
    }),
    parseFile: builder.mutation<
      string,
      { sellerWorkspaceId: string; body: FormData }
    >({
      query(arg) {
        const { sellerWorkspaceId, body } = arg;
        return {
          url: `hub/bot/api/v1/parse-file`,
          method: 'POST',
          params: { sellerWorkspaceId },
          body: body,
        };
      },
      transformResponse: (response: { parsedText: string }) => {
        return response.parsedText;
      },
    }),
  }),
});

export const { useGetProductsMutation, useParseFileMutation } = ProductApi;
