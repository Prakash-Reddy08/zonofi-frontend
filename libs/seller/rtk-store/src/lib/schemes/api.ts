import _ from 'lodash';
import { Api } from '../api';
import { ListInputItemOptions, addListInputItems } from '../filter';
import {
  CreateBuyXGetYRequest,
  Scheme,
  Schemes,
  SchemesRequest,
  CreateProductPercentageDiscount,
} from './model';

export const schemesApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getAllSchemes: builder.mutation<
      Schemes,
      { principalWorkspaceId: string; params?: SchemesRequest }
    >({
      query(arg) {
        const { params } = arg;
        const { body, ...restParams } = params || {};
        return {
          url: `commerce-v2/scheme/${arg.principalWorkspaceId}`,
          method: 'POST',
          params: restParams,
          body: body,
        };
      },
    }),
    getSchemeFilter: builder.mutation<
      Schemes,
      { principalWorkspaceId: string; params?: SchemesRequest }
    >({
      query(arg) {
        const { params } = arg;
        const { body, ...restParams } = params || {};
        return {
          url: `commerce-v2/scheme/${arg.principalWorkspaceId}`,
          method: 'POST',
          params: restParams,
          body: body,
        };
      },
      async onQueryStarted(request, { dispatch, queryFulfilled }) {
        queryFulfilled
          .then((response) => {
            if (request?.params?.dispatchFilters) {
              const cfaInputItems = response?.data?.cfa?.map((x) => {
                return {
                  id: x.id,
                  value: x.supplierName,
                  selected: false,
                };
              });
              dispatch(
                addListInputItems({
                  inputItems: cfaInputItems,
                  key: ListInputItemOptions.cfa,
                })
              );

              const divisionInputItems = response?.data?.division?.map((x) => {
                return {
                  id: x.id,
                  value: x.name,
                  selected: false,
                };
              });
              dispatch(
                addListInputItems({
                  inputItems: divisionInputItems,
                  key: ListInputItemOptions.divisions,
                })
              );
            }
          })
          .catch((error) => {
            console.log(error);
          });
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
  useCreateProductDiscountMutation,
  useLazyGetSchemeQuery,
  useGetAllSchemesMutation,
  useGetSchemeFilterMutation,
} = schemesApi;
