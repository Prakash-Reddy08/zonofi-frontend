import { Api } from '../api';
import {
  CreateBuyXGetYRequest,
  Scheme,
  Schemes,
  SchemesRequest,
  CreateProductPercentageDiscount,
} from './model';

export const schemesApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getAllSchemes: builder.query<
      Schemes,
      { principalWorkspaceId: string; params?: SchemesRequest }
    >({
      query(arg) {
        return {
          url: `commerce-v2/scheme/${arg.principalWorkspaceId}`,
          method: 'GET',
          params: arg.params,
        };
      },
    }),
    getScheme: builder.query<
      Scheme,
      { principalWorkspaceId: string; id: number }
    >({
      query(arg) {
        return {
          url: `commerce-v2/scheme/${arg.principalWorkspaceId}/${arg.id}`,
          method: 'GET',
        };
      },
    }),
    createBuyXGetY: builder.mutation<
      Scheme,
      { principalWorkspaceId: string; params: CreateBuyXGetYRequest }
    >({
      query(arg) {
        return {
          url: `commerce-v2/scheme/buyXgetYfree/${arg.principalWorkspaceId}`,
          method: 'POST',
          body: arg.params,
        };
      },
    }),
    createProductDiscount: builder.mutation<
      Scheme,
      { principalWorkspaceId: string; params: CreateProductPercentageDiscount }
    >({
      query(arg) {
        return {
          url: `commerce-v2/scheme/productdiscount/${arg.principalWorkspaceId}`,
          method: 'POST',
          body: arg.params,
        };
      },
    }),
  }),
});

export const {
  useCreateBuyXGetYMutation,
  useLazyGetAllSchemesQuery,
  useCreateProductDiscountMutation,
  useLazyGetSchemeQuery,
} = schemesApi;
