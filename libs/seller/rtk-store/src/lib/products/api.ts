import { Api } from '..';
import _ from 'lodash';
import { Products, ProductsRequestParams } from './model';

export const productsApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getProductsList: builder.mutation<
      Products,
      {
        body: ProductsRequestParams;
        workspaceId: string;
        pageNo: number;
        pageSize: number;
      }
    >({
      query: (args) => ({
        url: `commerce-v2/products/search/${args.workspaceId}?pageNo=${args.pageNo}&pageSize=${args.pageSize}`,
        method: 'POST',
        body: args.body,
      }),
    }),
  }),
});

export const { useGetProductsListMutation } = productsApi;
