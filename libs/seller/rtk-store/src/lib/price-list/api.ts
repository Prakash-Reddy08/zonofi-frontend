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
} from './model';

export const priceListApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    priceList: builder.query<PriceListResponse, PriceListRequest>({
      query: (args) => ({
        url: `hub/commerce-v2/pricing/all/${
          args.sellerWorkspaceId
        }?${getQueryParams(args)}`,
        method: 'GET',
      }),
    }),
    productPriceList: builder.query<Products, ProductsRequestBody>({
      query: (args) => ({
        url: `hub/commerce-v2/pricing/product/list/${
          args.sellerWorkspaceId
        }?${getQueryParams(args)}`,
        method: 'GET',
      }),
    }),
    priceListFilters: builder.query<
      PriceListFilterResponse,
      PriceListFilterRequest
    >({
      query: (args) => ({
        url: `hub/commerce-v2/pricing/price-filter/${args.sellerWorkspaceId}`,
        method: 'GET',
        params: {
          sellerWorkspaceId: args.sellerWorkspaceId,
          workspaceId: args.workspaceId,
        },
      }),
      async onQueryStarted(request, { dispatch, queryFulfilled }) {
        queryFulfilled.then((response) => {
          const appliedFilters = store.getState()?.filtersData?.appliedFilters;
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
  }),
});

export const {
  useLazyPriceListQuery,
  useLazyPriceListFiltersQuery,
  useLazyProductPriceListQuery,
} = priceListApi;
