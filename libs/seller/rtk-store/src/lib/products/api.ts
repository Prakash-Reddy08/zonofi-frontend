import { Api } from '../api';
import _ from 'lodash';
import {
  CreateProductRequest,
  CreateProductResponse,
  Divisions,
  Product,
  Products,
  ProductSKUsRequest,
  ProductsRequestBody,
  ProductsRequestParams,
  TaxCategoryResponse,
  AddDivisionsToProductResponse,
} from './model';

export const productsApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getProductsList: builder.mutation<
      Products,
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
    getDivisions: builder.query<
      Divisions[],
      {
        workspaceId: string;
      }
    >({
      query(args) {
        return {
          url: `division?workspaceId=${args.workspaceId}`,
          method: 'GET',
        };
      },
    }),
    addDivisionsToProduct: builder.mutation<
      AddDivisionsToProductResponse,
      {
        body: {
          divisionIds: string[];
          productVariantIds: number[];
        };
        workspaceId: string;
      }
    >({
      query: (args) => ({
        url: `commerce-v2/division/productVariants/add/${args.workspaceId}`,
        method: 'POST',
        body: args.body,
      }),
    }),
  }),
});

export const {
  useGetProductsListMutation,
  useGetProductsBySKUIdsMutation,
  usePostProductDetailsMutation,
  useGetTaxCategoryQuery,
  useLazyGetDivisionsQuery,
  useAddDivisionsToProductMutation,
} = productsApi;
