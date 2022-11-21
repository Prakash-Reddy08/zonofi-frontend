import { Api } from '../api';
import { sentTeamInvite } from './modal';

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
  }),
  overrideExisting: true,
});

export const { useLazyGetChannelMembersSentInviteQuery } = sentTeamsInvitesApi;
