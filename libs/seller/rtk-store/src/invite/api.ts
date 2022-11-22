import { Api } from '../api';
import {
  PrincipalInviteResponse,
  TeamInvite,
  TeamInviteResponse,
  AcceptInviteResponse,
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
    getPrincipalInvite: builder.query<PrincipalInviteResponse, void>({
      query() {
        return { url: `principalinvite`, method: 'GET' };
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
  }),
});

export const {
  useLazyGetTeamInviteQuery,
  useLazyGetPrincipalInviteQuery,
  useAcceptTeamInviteMutation,
} = inviteApi;
