import { Api } from '../api';
import { ListInputItemOptions, addListInputItems } from '../filter';
import { getQueryParams } from '../helpers';
import { Products, ProductsRequestBody } from '../products';
import {
  PriceListResponse,
  PriceListRequest,
  PriceListFilterRequest,
  PriceListFilterResponse,
  CreatePriceListBody,
  GetPriceListItemsRsponse,
  GetPriceListItemsRequest,
  ValidatePriceListRes,
  ValidatePriceListReq,
  UpdatePriceListReq,
} from './model';

const mapDataToInputItems = (
  data: any,
  idKey: any,
  valueKey: any,
  name: string,
  eitherOr: boolean,
) => {
  const selectedOptions: any[] = [];
  return data?.map((x: any) => ({
    id: x[idKey],
    value: x?.[valueKey],
    selected: selectedOptions?.includes(x[idKey]) ? true : false,
    eitherOr:eitherOr,
  }));
};

export const priceListApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    priceList: builder.mutation<
      PriceListResponse,
      { priceListRequest: PriceListRequest }
    >({
      query: (args) => {
        const { priceListRequest } = args;
        return {
          url: `hub/commerce-v2/pricing/all/${priceListRequest.sellerWorkspaceId}`,
          method: 'POST',
          body: priceListRequest,
        };
      },
    }),
    productPriceList: builder.mutation<
      Products,
      { productPriceList: ProductsRequestBody; dispatchFilters?: boolean }
    >({
      query: (args) => ({
        url: `hub/commerce-v2/pricing/product/list/${
          args.productPriceList.sellerWorkspaceId
        }?${
          args.productPriceList.priceListId
            ? `priceListId=${args.productPriceList.priceListId}`
            : ''
        }${
          args.productPriceList.isDetails
            ? `&isDetails=${args.productPriceList.isDetails}`
            : ''
        }`,
        method: 'POST',
        body: args.productPriceList,
      }),
      async onQueryStarted(request, { dispatch, queryFulfilled }) {
        queryFulfilled.then((response) => {
          if (request.dispatchFilters) {
            const cfaInputItems = mapDataToInputItems(
              response.data.cfaSummary,
              'cfaId',
              'supplierName',
              ListInputItemOptions.cfa,
              false,
            )?.filter((x: any) => x.value);
            dispatch(
              addListInputItems({
                inputItems: cfaInputItems,
                key: ListInputItemOptions.cfa,
              })
            );

            const categoriesItem = mapDataToInputItems(
              response.data.categoryCodes,
              'categoryId',
              'categoryCode',
              ListInputItemOptions.categories,
              false
            );
            dispatch(
              addListInputItems({
                inputItems: categoriesItem,
                key: ListInputItemOptions.categories,
              })
            );

            const divisionInputItems = mapDataToInputItems(
              response.data.divisionSummary,
              'divisionId',
              'divisionCode',
              ListInputItemOptions.divisions,
              false
            )?.filter((x: any) => x.value);
            dispatch(
              addListInputItems({
                inputItems: divisionInputItems,
                key: ListInputItemOptions.divisions,
              })
            );
          }
        });
      },
    }),
    priceListFilters: builder.query<
      PriceListFilterResponse,
      { priceListFilterReq: PriceListFilterRequest }
    >({
      query: (args) => {
        const { priceListFilterReq } = args;
        return {
          url: `hub/commerce-v2/pricing/price-filter/${priceListFilterReq.sellerWorkspaceId}`,
          method: 'POST',
          body: priceListFilterReq,
        };
      },
      async onQueryStarted(request, { dispatch, queryFulfilled }) {
        queryFulfilled.then((response) => {
          const cfaInputItems = mapDataToInputItems(
            response?.data?.cfa,
            'id',
            'name',
            ListInputItemOptions.cfa,
            false
          )?.filter((x: any) => x.value);
          dispatch(
            addListInputItems({
              inputItems: cfaInputItems,
              key: ListInputItemOptions.cfa,
            })
          );

          const customerInputItems = mapDataToInputItems(
            response?.data?.customers,
            'id',
            'name',
            ListInputItemOptions.customers,
            false
          )?.filter((x: any) => x.value);
          dispatch(
            addListInputItems({
              inputItems: customerInputItems,
              key: ListInputItemOptions.customers,
            })
          );

          const criteria = response.data.criteria.map((item) => ({
            id: item,
            name: item,
          }));

          const criteriaItems = mapDataToInputItems(
            criteria,
            'id',
            'name',
            ListInputItemOptions.criteria,
            false,
          )?.filter((x: any) => x.value);
          dispatch(
            addListInputItems({
              inputItems: criteriaItems,
              key: ListInputItemOptions.criteria,
            })
          );
          const status = response.data.status.map((item) => ({
            id: item,
            name: item,
          }));

          const statusItems = mapDataToInputItems(
            status,
            'id',
            'name',
            ListInputItemOptions.priceListStatus,
            true
          )?.filter((x: any) => x.value);
          dispatch(
            addListInputItems({
              inputItems: statusItems,
              key: ListInputItemOptions.priceListStatus,
            })
          );
        });
      },
    }),
    createPriceList: builder.mutation<
      { response: string },
      { createPriceListBody: CreatePriceListBody }
    >({
      query: (args) => {
        const { createPriceListBody } = args;
        return {
          url: `hub/commerce-v2/pricing/${createPriceListBody.sellerWorkspaceId}`,
          method: 'POST',
          body: createPriceListBody,
        };
      },
    }),
    getPriceList: builder.query<
      GetPriceListItemsRsponse,
      GetPriceListItemsRequest
    >({
      query: (args) => ({
        url: `hub/commerce-v2/pricing/details/${args.sellerWorkspaceId}`,
        method: 'GET',
        params: args,
      }),
    }),
    validatePriceList: builder.query<
      ValidatePriceListRes,
      ValidatePriceListReq
    >({
      query: (args) => ({
        url: `hub/commerce-v2/pricing/validate/${
          args.sellerWorkspaceId
        }?${getQueryParams(args)}`,
        method: 'GET',
      }),
    }),
    updatePriceList: builder.mutation<any, UpdatePriceListReq>({
      query: (args) => ({
        url: `hub/commerce-v2/pricing/update/${args.sellerWorkspaceId}`,
        method: 'PUT',
        body: args,
        responseHandler: (response) => {
          return response.text();
        },
      }),
    }),
    pincode: builder.query<{ postalCodes: string[] }, { workspaceId: string }>({
      query: (args) => ({
        url: `pincodes?sellerWorkspaceId=${args.workspaceId}`,
        method: 'GET',
      }),
    }),
  }),
});

export const {
  useLazyPincodeQuery,
  usePriceListMutation,
  useLazyPriceListFiltersQuery,
  useProductPriceListMutation,
  useCreatePriceListMutation,
  useLazyGetPriceListQuery,
  useLazyValidatePriceListQuery,
  useUpdatePriceListMutation,
} = priceListApi;
