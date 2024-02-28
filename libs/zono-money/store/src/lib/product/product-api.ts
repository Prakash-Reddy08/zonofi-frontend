import { zonoApi } from '../api';
import {
  ProductListResponse,
  ProductsRequestBody,
  ProductsRequestParams,
} from './product-model';

export const ProductApi = zonoApi.injectEndpoints({
  endpoints: (builder) => ({
    getProductsList: builder.mutation<
      ProductListResponse,
      {
        params: ProductsRequestParams;
        workspaceId: string;
        body: ProductsRequestBody;
      }
    >({
      query: (args) => ({
        url: `commerce-v2/products/search/${args.workspaceId}`,
        method: 'POST',
        body: args.body,
        params: args.params,
      }),
    }),
  }),
});

export const { useGetProductsListMutation } = ProductApi;
