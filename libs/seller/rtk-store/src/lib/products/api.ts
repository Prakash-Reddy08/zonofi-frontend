import { Api } from '../api';
import { ListInputItemOptions, addListInputItems } from '../filter';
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
  RecommendedProductsBody,
  RecommendedProducts,
  UpdateRecommendedProductRequest,
  CollectionData,
} from './model';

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
        url: `hub/commerce-v2/products/search/${args.workspaceId}?sellerWorkspaceId=${args.workspaceId}`,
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
                'divisionId',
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
                'cfaId',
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
        url: `hub/commerce-v2/products/search/customer/${args.workspaceId}?sellerWorkspaceId=${args.workspaceId}`,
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
                'divisionId',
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
                'cfaId',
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
        url: `hub/commerce-v2/products/findById/${args.workspaceId}?sellerWorkspaceId=${args.workspaceId}`,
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
        url: `hub/commerce-v2/products/${args.workspaceId}?sellerWorkspaceId=${args.workspaceId}`,
        method: 'POST',
        body: args.body,
      }),
    }),
    getTaxCategory: builder.query<TaxCategoryResponse, string>({
      query(arg) {
        return {
          url: `hub/commerce-v2/taxation/category/${arg}?sellerWorkspaceId=${arg}`,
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
        url: `hub/commerce-v2/division/productVariants/add/${args.workspaceId}?sellerWorkspaceId=${args.workspaceId}`,
        method: 'POST',
        body: args.body,
      }),
    }),
    recommendedProducts: builder.mutation<
      RecommendedProductsResponse,
      {
        workspaceId: string;
        body: RecommendedProductsBody;
      }
    >({
      query: (args) => {
        return {
          url: `hub/commerce-v2/recommended-products/${args.workspaceId}?sellerWorkspaceId=${args.workspaceId}`,
          method: 'POST',
          body: args.body,
        };
      },
    }),
    updateRecommendedProduct: builder.mutation<
      RecommendedProducts,
      UpdateRecommendedProductRequest
    >({
      query: (args) => ({
        url: `hub/commerce-v2/recommended-product/${args.workspaceId}?sellerWorkspaceId=${args.workspaceId}`,
        method: 'POST',
        body: args.body,
      }),
    }),
    collectionList: builder.query<
      { collections: CollectionData[] },
      { sellerWorkspaceId: string }
    >({
      query(arg) {
        return {
          url: `hub/commerce-v2/collections/${arg.sellerWorkspaceId}?sellerWorkspaceId=${arg.sellerWorkspaceId}`,
          method: 'GET',
        };
      },
      transformResponse: (res: any) => {
        return {
          collections: res?.items?.map((x: any) =>
            x?.translations?.map((y: any) => {
              return { parentId: x?.id, ...y };
            })
          ),
        };
      },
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
  useRecommendedProductsMutation,
  useUpdateRecommendedProductMutation,
  useLazyCollectionListQuery,
} = productsApi;
