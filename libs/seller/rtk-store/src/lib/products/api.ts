import { Api } from '..';
import _ from 'lodash';
import { Products } from './model';

export const productsApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getProductsList: builder.query<Products, { workspaceId: string }>({
      query: (args) => ({
        url: `commerce/products/${args.workspaceId}`,
        method: 'GET',
      }),
    }),
  }),
});

export const { useLazyGetProductsListQuery } = productsApi;
