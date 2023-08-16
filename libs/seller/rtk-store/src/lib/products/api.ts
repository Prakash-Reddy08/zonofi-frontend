import { Api } from '../api/root-api';
import { ListInputItemOptions, addListInputItems } from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import {
  CreateProductRequest,
  CreateProductResponse,
  Product,
  Products,
  ProductSKUsRequest,
  ProductsRequestBody,
  ProductsRequestParams,
  TaxCategoryResponse,
  AddDivisionsToProductResponse,
  RecommendedProductsResponse,
  RecommendedProductsParams,
  UpdateRecommendedProductRequest,
  RecommendedProducts,
} from './model';
import { getQueryParams } from '@zonofi/shared';

export const productsApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getProductsList: builder.mutation<
      Products,
      {
        params: ProductsRequestParams;
        workspaceId: string;
        body: ProductsRequestBody;
        dispatchFilter?: boolean;
      }
    >({
      query: (args) => ({
        url: `commerce-v2/products/search/${args.workspaceId}`,
        method: 'POST',
        body: args.body,
        params: args.params,
      }),
      async onQueryStarted(request, { dispatch, queryFulfilled }) {
        queryFulfilled
          .then((response) => {
            if (request?.dispatchFilter) {
              const mapDataToInputItems = (
                data: any,
                idKey: any,
                valueKey: any
              ) =>
                data?.map((x: any) => ({
                  id: x[idKey],
                  value: x[valueKey],
                  selected: false,
                }));

              const divisionInputItems = mapDataToInputItems(
                response?.data?.divisionSummary,
                'id',
                'name'
              );
              dispatch(
                addListInputItems({
                  inputItems: divisionInputItems,
                  key: ListInputItemOptions.divisions,
                })
              );
              const cfaInputItems = mapDataToInputItems(
                response?.data?.cfaSummary,
                'id',
                'supplierName'
              );
              dispatch(
                addListInputItems({
                  inputItems: cfaInputItems,
                  key: ListInputItemOptions.cfa,
                })
              );
            }
          })
          .catch((error) => console.log(error));
      },
    }),
    getCfaProductsList: builder.mutation<
      Products,
      {
        params: ProductsRequestParams;
        workspaceId: string;
        body: ProductsRequestBody;
        dispatchFilter?: boolean;
      }
    >({
      query: (args) => ({
        url: `commerce-v2/products/search/customer/${args.workspaceId}`,
        method: 'POST',
        body: args.body,
        params: args.params,
      }),
      async onQueryStarted(request, { dispatch, queryFulfilled }) {
        queryFulfilled
          .then((response) => {
            if (request?.dispatchFilter) {
              const mapDataToInputItems = (
                data: any,
                idKey: any,
                valueKey: any
              ) =>
                data?.map((x: any) => ({
                  id: x[idKey],
                  value: x[valueKey],
                  selected: false,
                }));

              const divisionInputItems = mapDataToInputItems(
                response?.data?.divisionSummary,
                'id',
                'name'
              );
              dispatch(
                addListInputItems({
                  inputItems: divisionInputItems,
                  key: ListInputItemOptions.divisions,
                })
              );
              const cfaInputItems = mapDataToInputItems(
                response?.data?.cfaSummary,
                'id',
                'supplierName'
              );
              dispatch(
                addListInputItems({
                  inputItems: cfaInputItems,
                  key: ListInputItemOptions.cfa,
                })
              );
            }
          })
          .catch((error) => console.log(error));
      },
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
      { product: CreateProductResponse; status: string; statusCode: number },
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
    getTaxCategory: builder.query<TaxCategoryResponse, string>({
      query(arg) {
        return {
          url: `commerce-v2/taxation/category/${arg}`,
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
    getRecommendedProducts: builder.query<
      RecommendedProductsResponse,
      {
        workspaceId: string;
        params: RecommendedProductsParams;
      }
    >({
      query: (args) => {
        const queryParams = getQueryParams(args.params);
        return {
          url: `commerce-v2/recommended-products/${args.workspaceId}?${queryParams}`,
          method: 'GET',
        };
      },
    }),
    updateRecommendedProduct: builder.mutation<
      RecommendedProducts,
      UpdateRecommendedProductRequest
    >({
      query: (args) => ({
        url: `commerce-v2/recommended-product/${args.workspaceId}`,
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
  useLazyGetTaxCategoryQuery,
  useAddDivisionsToProductMutation,
  useGetCfaProductsListMutation,
  useLazyGetRecommendedProductsQuery,
  useUpdateRecommendedProductMutation,
} = productsApi;
