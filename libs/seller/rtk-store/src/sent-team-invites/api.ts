import { Api } from '../api';
import { sentTeamInvite, TeamInvitesRequest } from './modal';

export const sentTeamsInvitesApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getChannelMembersSentInvite: builder.query<
      sentTeamInvite[],
      { workspaceId: string }
    >({
      query: (args) => ({
        url: `teams/list/${
          args.workspaceId
        }?includeCustomerGroups=${true}&&includePendingInvites=${true}`,
        method: 'GET',
      }),
    }),
    sendTeamMemberInvite: builder.mutation<
      sentTeamInvite[],
      TeamInvitesRequest
    >({
      query(params) {
        return {
          url: `send/teaminvites`,
          method: 'POST',
          body: params,
        };
      },
    }),
  }),
  overrideExisting: true,
});

export const {
  useLazyGetChannelMembersSentInviteQuery,
  useSendTeamMemberInviteMutation,
} = sentTeamsInvitesApi;
