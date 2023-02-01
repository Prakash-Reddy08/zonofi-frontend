import { Api } from '..';
import _ from 'lodash';
import {
  CreateProductRequest,
  CreateProductResponse,
  Product,
  Products,
  ProductSKUsRequest,
  ProductsRequestParams,
  TaxCategoryResponse,
} from './model';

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
    getProductsBySKUIds: builder.mutation<
      Product[],
      {
        body: ProductSKUsRequest;
        workspaceId: string;
      }
    >({
      query: (args) => ({
        url: `commerce-v2/products/findById/${args.workspaceId}`,
        method: 'POST',
        body: args.body,
      }),
    }),
    postProductDetails: builder.mutation<
      CreateProductResponse,
      {
        body: CreateProductRequest;
        workspaceId: string;
      }
    >({
      query: (args) => ({
        url: `commerce-v2/products/${args.workspaceId}`,
        method: 'POST',
        body: args.body,
      }),
    }),
    getTaxCategory: builder.query<TaxCategoryResponse, void>({
      query() {
        return {
          url: `commerce-v2/taxation/category`,
          method: 'GET',
        };
      },
    }),
  }),
});

export const {
  useGetProductsListMutation,
  useGetProductsBySKUIdsMutation,
  usePostProductDetailsMutation,
  useGetTaxCategoryQuery,
} = productsApi;
