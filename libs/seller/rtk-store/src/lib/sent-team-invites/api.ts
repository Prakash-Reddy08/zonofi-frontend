import { Api } from '../api/root-api';
import {
  ReinviteRequest,
  RevokeRequest,
  sentTeamInvite,
  TeamInvitesRequest,
  UpdateRoleRequest,
  UpdateTeamInvitesRequest,
  UpdateTeamInviteResponse,
  RolesAndPermissionsRequest,
  RoleByIDsRequest,
  RoleByIDsResponse,
  RolesAndPermissionsResponse,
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
    updateTeamMemberInvite: builder.mutation<
    UpdateTeamInviteResponse,
    UpdateTeamInvitesRequest
  >({
    query(params) {
      return {
        url: `teamMember/create`,
        method: 'POST',
        body: params,
      };
    },
    invalidatesTags: ['TeamInvites']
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
    getRolesAndPermissions: builder.query<RolesAndPermissionsResponse, RolesAndPermissionsRequest>({
      query(args) {
        return {
          url: 'workspaces/roles/permissions',
          method: 'GET',
          params: args,
        };
      },
    }),
    getRoleByIDs: builder.mutation<RoleByIDsResponse, RoleByIDsRequest>({
      query(args) {
        return {
          url: 'workspaces/roles/permission/list',
          method: 'POST',
          body: args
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
  useUpdateTeamMemberInviteMutation,
  useLazyGetRolesAndPermissionsQuery,
  useGetRoleByIDsMutation,
  
} = sentTeamsInvitesApi;
