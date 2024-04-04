import { Api } from '../api';
import { TeamMember, TeamMembersRequest } from '../filter';
import {
  ReinviteRequest,
  RevokeRequest,
  sentTeamInvite,
  TeamInvitesRequest,
  UpdateRoleRequest,
} from './model';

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
    filterTeamMembersList: builder.query<TeamMember[], TeamMembersRequest>({
      query: (args) => ({
        url: `teams/list/${args.workspaceId}?includeCustomerGroups=${true}`,
        method: 'GET',
        params: args,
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
    updateInviteStatus: builder.mutation<string, string>({
      query(id) {
        return {
          url: `teams/${id}`,
          method: 'PUT',
          body: { status: 'P' },
          responseHandler: (response) => response.text(),
        };
      },
    }),
    reinviteTeamMember: builder.mutation<string, ReinviteRequest>({
      query(args) {
        return {
          url: 'teams/reinvite',
          method: 'POST',
          body: args,
          responseHandler: (response) => response.text(),
        };
      },
    }),
    revokeTeamMember: builder.mutation<string, RevokeRequest>({
      query(args) {
        return {
          url: 'workspaces/members/revoke',
          method: 'POST',
          body: args,
          responseHandler: (response) => response.text(),
        };
      },
    }),
    updateTeamMemberRole: builder.mutation<string, UpdateRoleRequest>({
      query(args) {
        return {
          url: 'workspaces/members/role',
          method: 'POST',
          body: args,
          responseHandler: (response) => response.text(),
        };
      },
    }),
  }),
  overrideExisting: true,
});

export const {
  useLazyGetChannelMembersSentInviteQuery,
  useSendTeamMemberInviteMutation,
  useUpdateInviteStatusMutation,
  useReinviteTeamMemberMutation,
  useRevokeTeamMemberMutation,
  useUpdateTeamMemberRoleMutation,
  useLazyFilterTeamMembersListQuery,
} = sentTeamsInvitesApi;
