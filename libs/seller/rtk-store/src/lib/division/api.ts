import { getQueryParams } from '@zonofi/shared';
import { Api } from '../api';
import {
  AssignDivisionRequest,
  CreateDivision,
  DivisionResponse,
  DivisionCustomer,
  DivisionTeamMember,
  Division,
} from './model';

export const divisionApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getDivisions: builder.query<
      DivisionResponse,
      {
        workspaceId: string;
        id?: string;
        searchKey?: string;
        pageNo?: number;
        pageSize?: number;
      }
    >({
      query(arg) {
        const { workspaceId, ...params } = arg;
        const queryParams = getQueryParams(params); 
        return {
          url: `division?workspaceId=${workspaceId}&${queryParams}`,
          method: 'GET',
        };
      },
    }),
    getDivisionCustomers: builder.query<
      DivisionCustomer[],
      { workspaceId: string; id: string }
    >({
      query(arg) {
        return {
          url: `division/${arg.id}/customers`,
          params: { workspaceId: arg.workspaceId },
          method: 'GET',
        };
      },
    }),
    getDivisionTeamMembers: builder.query<
      DivisionTeamMember[],
      { divisionId: string }
    >({
      query(arg) {
        return {
          url: `division/team-members`,
          method: 'GET',
          params: arg,
        };
      },
    }),
    createOrUpdateDivision: builder.mutation<Division, CreateDivision>({
      query(arg) {
        return {
          url: `division`,
          body: arg,
          method: 'POST',
        };
      },
    }),
    assignCustomerToDivision: builder.mutation<
      DivisionCustomer,
      AssignDivisionRequest
    >({
      query(arg) {
        {
          return {
            url: `division/customer/add`,
            body: arg,
            method: 'POST',
          };
        }
      },
    }),
    assignTeamMemberToDivision: builder.mutation<
      DivisionTeamMember,
      AssignDivisionRequest
    >({
      query(arg) {
        {
          return {
            url: `division/team-member/add`,
            body: arg,
            method: 'POST',
          };
        }
      },
    }),
  }),
});

export const {
  useLazyGetDivisionsQuery,
  useLazyGetDivisionCustomersQuery,
  useLazyGetDivisionTeamMembersQuery,
  useCreateOrUpdateDivisionMutation,
  useAssignCustomerToDivisionMutation,
  useAssignTeamMemberToDivisionMutation,
} = divisionApi;
