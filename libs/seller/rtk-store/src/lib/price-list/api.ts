import { Api } from '../api';
import { ListInputItemOptions, addListInputItems } from '../filter';
import { getQueryParams } from '../helpers';
import { Products, ProductsRequestBody } from '../products';
import { store } from '../root/store';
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

const appliedFilters = store?.getState()?.filtersData?.appliedFilters;
const mapDataToInputItems = (
  data: any,
  idKey: any,
  valueKey: any,
  name: string
) => {
  const selectedOptions: any[] = [];
  const key = name as ListInputItemOptions;
  if (
    appliedFilters?.listInputItem &&
    appliedFilters?.listInputItem?.[key] &&
    appliedFilters?.listInputItem[key]?.length
  ) {
    const optionsArray = appliedFilters?.listInputItem
      ? appliedFilters?.listInputItem[key]
      : [];
    optionsArray?.forEach((option) => {
      if (option?.selected) {
        selectedOptions.push(option?.id);
      }
    });
  }
  return data?.map((x: any) => ({
    id: x[idKey],
    value: x?.[valueKey],
    selected: selectedOptions?.includes(x[idKey]) ? true : false,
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
      { productPriceList: ProductsRequestBody; dispatchFilters: boolean }
    >({
      query: (args) => ({
        url: `hub/commerce-v2/pricing/product/list/${args.productPriceList.sellerWorkspaceId}`,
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
              ListInputItemOptions.cfa
            )?.filter((x: any) => x.value);
            dispatch(
              addListInputItems({
                inputItems: cfaInputItems,
                key: ListInputItemOptions.cfa,
              })
            );

            const divisionInputItems = mapDataToInputItems(
              response.data.divisionSummary,
              'divisionId',
              'divisionCode',
              ListInputItemOptions.divisions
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
            ListInputItemOptions.cfa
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
            ListInputItemOptions.customers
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
            ListInputItemOptions.criteria
          )?.filter((x: any) => x.value);
          dispatch(
            addListInputItems({
              inputItems: criteriaItems,
              key: ListInputItemOptions.criteria,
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
    updatePriceList: builder.mutation<{ response: string }, UpdatePriceListReq>({
      query: (args) => ({
        url:`hub/commerce-v2/pricing/update/${args.sellerWorkspaceId}`,
        method:'PUT',
        body: args,
        responseHandler: (response) => response.text(),
      }),
    }),
  }),
});

export const {
  usePriceListMutation,
  useLazyPriceListFiltersQuery,
  useProductPriceListMutation,
  useCreatePriceListMutation,
  useLazyGetPriceListQuery,
  useLazyValidatePriceListQuery,
  useUpdatePriceListMutation,
} = priceListApi;
