import { Api } from '..';
import _ from 'lodash';
import { Products, ProductsRequestParams } from './model';

export const productsApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getProductsList: builder.query<
      Products,
      { workspaceId: string; params: ProductsRequestParams }
    >({
      query: (args) => ({
        url: `commerce-v2/products/search/${args.workspaceId}`,
        method: 'GET',
        params: args.params,
      }),
    }),
  }),
});

export const { useLazyGetProductsListQuery } = productsApi;
