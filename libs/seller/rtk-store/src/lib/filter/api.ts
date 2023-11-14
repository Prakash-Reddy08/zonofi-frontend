import { Api } from '../api';
import {
  FilterCustomers,
  FilterState,
  ProductsDivisions,
  ProductsFacets,
  Routes,
  TeamMember,
  TranslationsResponseData,
  TeamMembersRequest,
} from './model';

export const filtersApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    filterCustomerList: builder.query<FilterCustomers[], string>({
      query(arg) {
        return {
          url: `customers/${arg}`,
          method: 'GET',
        };
      },
      transformResponse: (res: any) => {
        return res.customers ?? [];
      },
    }),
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
          url: `commerce-v2/products/search/${arg.sellerWorkspaceId}`,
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
        url: `teams/list/${args.workspaceId}?includeCustomerGroups=${true}&includePendingInvites=${true}&includeInactive=${true}`,
        method: 'GET',
      }),
      providesTags: ['TeamInvites']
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
          url: `commerce-v2/collections/${arg.sellerWorkspaceId}`,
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
  useLazyGetUserSupportListQuery
} = filtersApi;
