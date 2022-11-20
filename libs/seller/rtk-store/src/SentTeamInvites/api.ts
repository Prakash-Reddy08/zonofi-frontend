import { Api } from '../api';
import { sentTeamInviteModal } from './modal';
import { getSentTeamInvitesSuccess } from './Slice';

export const sentTeaminviteApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getChannelMembersSentInvite: builder.query<sentTeamInviteModal[], { workspaceId: string }>({
      query: (args) => ({
        url: `teams/list/${args.workspaceId}?includeCustomerGroups=${true}&&includePendingInvites=${true}`,
        method: 'GET',
      }),
      async onQueryStarted(id, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          console.log(data,"lplplplplpl")
          dispatch(getSentTeamInvitesSuccess({ teamInvites: data }));
        } catch (err) {
          console.log(err, 'dispatchErr');
        }
      },
    }),
  }),
  overrideExisting: true,
});

export const {
  useLazyGetChannelMembersSentInviteQuery
} = sentTeaminviteApi;
