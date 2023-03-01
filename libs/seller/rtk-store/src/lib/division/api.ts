import { Api } from '../api';
import {
  AssignDivisionRequest,
  CreateDivision,
  Division,
  DivisionCustomer,
  DivisionTeamMember,
} from './model';

export const divisionApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getDivisions: builder.query<
      Division[],
      { workspaceId: string; id?: string }
    >({
      query(arg) {
        return {
          url: `division`,
          params: arg,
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
          params: arg,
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
            params: arg,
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
            params: arg,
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
