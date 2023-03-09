import { Api } from '../../lib';
import {
  PrincipalInvite,
  PrincipalInviteResponse,
  TeamInvite,
  TeamInviteResponse,
  AcceptInviteResponse,
  CustomerInviteResponse,
} from './model';

export const inviteApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getTeamInvite: builder.query<TeamInvite[], void>({
      query() {
        return {
          url: `teamInvite`,
          method: 'GET',
        };
      },
      transformResponse: (response: TeamInviteResponse) => {
        return response.teamInvites;
      },
    }),
    getPrincipalInvite: builder.query<PrincipalInvite[], void>({
      query() {
        return { url: `principalinvite`, method: 'GET' };
      },
      transformResponse: (response: PrincipalInviteResponse) => {
        return response.principalInvites;
      },
    }),
    acceptTeamInvite: builder.mutation<AcceptInviteResponse, string>({
      query(teamMemberId) {
        return {
          url: `teaminvite/accept/${teamMemberId}`,
          method: 'PUT',
        };
      },
    }),
    acceptPrincipalInvite: builder.mutation<
      AcceptInviteResponse,
      { inviteId: string; workspaceId: string }
    >({
      query(params) {
        return {
          url: `accept/principalinvite/${params.inviteId}`,
          method: 'PUT',
          body: { invitedWorkspaceId: params.workspaceId },
        };
      },
    }),
    getCustomerInviteDetails: builder.query<CustomerInviteResponse, string>({
      query: (id) => ({
        url: `invite/${id}`,
        method: 'GET',
      }),
    }),
  }),
});

export const {
  useLazyGetTeamInviteQuery,
  useLazyGetPrincipalInviteQuery,
  useAcceptTeamInviteMutation,
  useAcceptPrincipalInviteMutation,
  useLazyGetCustomerInviteDetailsQuery,
} = inviteApi;
