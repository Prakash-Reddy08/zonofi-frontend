import { Api } from '../api';
import {
  FilterCustomers,
  ProductsDivisions,
  ProductsFacets,
  Routes,
  TeamMember,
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
    filterProductsList: builder.query<
      {
        facets: ProductsFacets[];
        divisions: ProductsDivisions[];
      },
      {
        sellerWorkspaceId: string;
        customerWorksapceId?: string;
      }
    >({
      query(arg) {
        return {
          url: `commerce-v2/products/search/${arg.sellerWorkspaceId}`,
          method: 'POST',
          params: {
            customerWorksapceId: arg.customerWorksapceId,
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
    filterTeamMembersList: builder.query<TeamMember[], string>({
      query: (args) => ({
        url: `teams/list/${args}?includeCustomerGroups=${true}&&includePendingInvites=${true}`,
        method: 'GET',
      }),
    }),
  }),
});

export const {
  useLazyFilterCustomerListQuery,
  useLazyFilterDivisionListQuery,
  useLazyFilterHierarchyListQuery,
  useLazyFilterProductsListQuery,
  useLazyFilterTeamMembersListQuery,
} = filtersApi;
