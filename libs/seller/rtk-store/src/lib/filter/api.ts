import { ListInputItemOptions } from '@zonofi/shared';
import { Api } from '../api';
import { store } from '../root';
import {
  FilterCustomers,
  FilterState,
  ProductsDivisions,
  ProductsFacets,
  Routes,
  TeamMember,
  TranslationsResponseData,
  TeamMembersRequest,
  customerFilterRequest,
  OrderFilterResponse,
  OrderFilterRequest,
} from './model';
import { addListInputItems } from './slice';

export const filtersApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    filterCustomerList: builder.query<FilterCustomers[], customerFilterRequest>(
      {
        query(arg) {
          return {
            url: `customers/${arg.workspaceId}`,
            method: 'GET',
          };
        },
        async onQueryStarted(request, { dispatch, queryFulfilled }) {
          queryFulfilled.then((res) => {
            if (request?.dispatchFilter) {
              const inputItems = res?.data?.map((x) => {
                return {
                  id: x.id,
                  value: x.companyName,
                  selected: false,
                  eitherOr: request.eitherOr ? request.eitherOr : false,
                };
              });
              dispatch(
                addListInputItems({
                  inputItems: inputItems,
                  key: ListInputItemOptions.distributors,
                })
              );
            }
          });
        },
        // transformResponse: (res: { customers: FilterCustomers[] }) => {
        //   return res.customers ?? [];
        // },
      }
    ),
    filterHierarchyList: builder.query<Routes[], string>({
      query(arg) {
        return {
          url: `teams/groups/${arg}?hierarchy=route`,
          method: 'GET',
        };
      },
    }),
    getUserSupportList: builder.query<any[], string>({
      query(arg) {
        return {
          url: `admin/users`,
          method: 'GET',
        };
      },
    }),

    filterProductsList: builder.query<
      {
        facets: ProductsFacets[];
        divisions: ProductsDivisions[];
      },
      {
        sellerWorkspaceId: string;
        customerWorkspaceId?: string;
      }
    >({
      query(arg) {
        return {
          url: `hub/commerce-v2/products/search/${arg.sellerWorkspaceId}?sellerWorkspaceId=${arg.sellerWorkspaceId}`,
          method: 'POST',
          params: {
            customerWorkspaceId: arg.customerWorkspaceId,
          },
          body: {
            includeFacets: true,
            includeDivisions: true,
          },
        };
      },
      transformResponse: (res: any) => {
        return {
          facets: res.facets ?? [],
          divisions: res.divisionSummary ?? [],
        };
      },
    }),
    filterDivisionList: builder.query<
      { divisions: ProductsDivisions[]; status: string; statusCode: number },
      string
    >({
      query(arg) {
        return {
          url: 'division',
          method: 'GET',
          params: { workspaceId: arg },
        };
      },
    }),
    filterTeamMembersList: builder.query<TeamMember[], TeamMembersRequest>({
      query: (args) => ({
        url: `teams/list/${args.workspaceId}?includeCustomerGroups=${true}`,
        method: 'GET',
        params: args,
      }),
      providesTags: ['TeamInvites'],
    }),
    filterAllStates: builder.query<FilterState[], void>({
      query() {
        return { url: 'states', method: 'GET' };
      },
    }),
    filterCollectionList: builder.query<
      { collections: TranslationsResponseData[] },
      { sellerWorkspaceId: string }
    >({
      query(arg) {
        return {
          url: `hub/commerce-v2/collections/${arg.sellerWorkspaceId}?sellerWorkspaceId=${arg.sellerWorkspaceId}`,
          method: 'GET',
        };
      },
      transformResponse: (res: any) => {
        console.log(
          res?.items?.map(
            (x: any) =>
              x?.translations?.map((y: any) => {
                return { parentId: x?.id, ...y };
              }),
            'translations'
          )
        );
        return {
          collections: res?.items?.map((x: any) =>
            x?.translations?.map((y: any) => {
              return { parentId: x?.id, ...y };
            })
          ),
        };
      },
    }),
    ordersFilters: builder.mutation<OrderFilterResponse, OrderFilterRequest>({
      query: (args) => ({
        url: `hub/commerce-v2/order-filter?sellerWorkspaceId=${args.workspaceId}`,
        method: 'POST',
        body: args,
      }),
      async onQueryStarted(request, { dispatch, queryFulfilled }) {
        queryFulfilled
          .then((response) => {
            const appliedFilters =
              store.getState()?.filtersData?.appliedFilters;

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
                value: x[valueKey],
                selected: selectedOptions?.includes(x[idKey]) ? true : false,
              }));
            };

            const cfaInputItems = mapDataToInputItems(
              response?.data?.fulfillments,
              'cfaIds',
              'cfaName',
              ListInputItemOptions.cfa
            )?.filter((x: any) => x.value);
            dispatch(
              addListInputItems({
                inputItems: cfaInputItems,
                key: ListInputItemOptions.cfa,
              })
            );

            const divisionInputItems = mapDataToInputItems(
              response?.data?.divisions,
              'divisionId',
              'divisionName',
              ListInputItemOptions.divisions
            )?.filter((x: any) => x.value);
            dispatch(
              addListInputItems({
                inputItems: divisionInputItems,
                key: ListInputItemOptions.divisions,
              })
            );

            const headDivisionInputItems = mapDataToInputItems(
              response?.data?.headDivisions,
              'headDivisionId',
              'headDivisionName',
              ListInputItemOptions.headDivision
            )?.filter((x: any) => x.value);
            dispatch(
              addListInputItems({
                inputItems: headDivisionInputItems,
                key: ListInputItemOptions.headDivision,
              })
            );

            const customerInputItems = mapDataToInputItems(
              response?.data?.customers,
              'customerId',
              'customerName',
              ListInputItemOptions.customers
            )?.filter((x: any) => x.value);
            dispatch(
              addListInputItems({
                inputItems: customerInputItems,
                key: ListInputItemOptions.customers,
              })
            );

            const getStatus = (status: string) => {
              switch (status) {
                case 'SubmittedByCustomer':
                  return 'Submitted';
                case 'Approved':
                  return 'Accepted';
                case 'WaitingForCNF':
                  return 'Waiting For CNF';
                case 'AddingItems':
                  return 'Draft';
                default:
                  return status;
              }
            };

            const statuses = response.data.status;
            const statusInputItems = () => {
              return statuses
                .map((value) => {
                  let selected = false;

                  if (
                    appliedFilters?.listInputItem &&
                    appliedFilters?.listInputItem[
                      ListInputItemOptions.orderStatus
                    ] &&
                    appliedFilters?.listInputItem[
                      ListInputItemOptions.orderStatus
                    ]?.length
                  ) {
                    const optionsArray = appliedFilters?.listInputItem
                      ? appliedFilters?.listInputItem[
                          ListInputItemOptions.orderStatus
                        ]
                      : [];
                    optionsArray?.forEach((option) => {
                      if (option?.id === value?.status && option?.selected) {
                        selected = true;
                      }
                    });
                  }

                  return {
                    id: value?.status,
                    value: getStatus(value?.status),
                    selected: selected,
                  };
                })
                .filter(
                  (x) => !(x.id === 'Submitted' || x.id === 'ORDER_SUBMITTED')
                );
            };
            dispatch(
              addListInputItems({
                inputItems: statusInputItems(),
                key: ListInputItemOptions.orderStatus,
              })
            );
          })
          .catch((error) => console.log(error));
      },
    }),
  }),
});

export const {
  useLazyFilterCustomerListQuery,
  useLazyFilterDivisionListQuery,
  useLazyFilterHierarchyListQuery,
  useLazyFilterProductsListQuery,
  useLazyFilterTeamMembersListQuery,
  useLazyFilterAllStatesQuery,
  useLazyFilterCollectionListQuery,
  useLazyGetUserSupportListQuery,
  useOrdersFiltersMutation,
} = filtersApi;
