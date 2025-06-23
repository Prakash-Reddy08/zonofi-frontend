import { Api } from '../api';

import {
  GetAllGroupsResponse,
  GetAllGroupsRequest,
  CreateGroupsResponse,
  CreateGroupsRequest,
  UpdateGroupsResponse,
  UpdateGroupsRequest,
  DeleteGroupsRequest,
  CreateFolderResponse,
  CreateFolderRequest,
  RenameFolderRequest,
  RenameFolderResponse,
  DeleteFolderRequest,
  DeleteFolderResponse,
  MoveFolderResponse,
  MoveFolderRequest,
  GetGroupMembersResponse,
  GetGroupMembersRequest,
  DeleteGroupMembersResponse,
  DeleteGroupMembersRequest,
  AddGroupMembersResponse,
  AddGroupMembersRequest,
  MoveGroupsResponse,
  MoveGroupsRequest,
} from './model';

export const groupsApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getAllGroups: builder.query<GetAllGroupsResponse, GetAllGroupsRequest>({
      query(arg) {
        return {
          url: `/hub/orgs/api/customer-group`,
          method: 'GET',
          params: arg,
        };
      },
    }),

    createGroup: builder.mutation<CreateGroupsResponse, CreateGroupsRequest>({
      query(arg) {
        const { body, ...otherParams } = arg;
        return {
          url: `/hub/orgs/api/customer-group`,
          method: 'POST',
          params: otherParams,
          body: body,
        };
      },
    }),

    updateGroup: builder.mutation<UpdateGroupsResponse, UpdateGroupsRequest>({
      query(arg) {
        const { groupId, body, ...otherParams } = arg;
        return {
          url: `/hub/orgs/api/customer-group/${groupId}`,
          method: 'PUT',
          params: otherParams,
          body: body,
        };
      },
    }),
    moveGroup: builder.mutation<MoveGroupsResponse, MoveGroupsRequest>({
      query(arg) {
        const { groupId, body, ...params } = arg;
        return {
          url: `/hub//orgs/api/customer-group/${groupId}/move`,
          method: 'PUT',
          params: params,
          body: body,
        };
      },
    }),

    deleteGroup: builder.mutation<any, DeleteGroupsRequest>({
      query(arg) {
        const { groupId, ...params } = arg;
        return {
          url: `/hub/orgs/api/customer-group/${groupId}`,
          method: 'DELETE',
          params: params,
        };
      },
    }),

    createGroupFolder: builder.mutation<
      CreateFolderResponse,
      CreateFolderRequest
    >({
      query(arg) {
        const { body, ...otherParams } = arg;
        return {
          url: `/hub/orgs/api/folders`,
          method: 'POST',
          params: otherParams,
          body,
        };
      },
    }),

    renameGroupFolder: builder.mutation<
      RenameFolderResponse,
      RenameFolderRequest
    >({
      query(arg) {
        const { body, sellerWorkspaceId, folderId } = arg;
        return {
          url: `/hub/orgs/api/folders/${folderId}/rename`,
          method: 'PUT',
          params: { sellerWorkspaceId },
          body,
        };
      },
    }),

    deleteGroupFolder: builder.mutation<
      DeleteFolderResponse,
      DeleteFolderRequest
    >({
      query(arg) {
        const { sellerWorkspaceId, folderId } = arg;
        return {
          url: `/hub/orgs/api/folders/${folderId}`,
          method: 'DELETE',
          params: { sellerWorkspaceId },
        };
      },
    }),

    moveGroupFolder: builder.mutation<MoveFolderResponse, MoveFolderRequest>({
      query(arg) {
        const { sellerWorkspaceId, folderId, body } = arg;
        return {
          url: `/hub/orgs/api/folders/${folderId}/move`,
          method: 'PUT',
          params: { sellerWorkspaceId },
          body,
        };
      },
    }),

    getGroupMembers: builder.query<
      GetGroupMembersResponse,
      GetGroupMembersRequest
    >({
      query(arg) {
        const { groupId, ...params } = arg;
        return {
          url: `/hub/orgs/api/customer-group/${groupId}/members`,
          method: 'GET',
          params: params,
          cache: 'no-cache',
        };
      },
      onQueryStarted(request, { dispatch, queryFulfilled }) {
        queryFulfilled.then((res) => {
          dispatch(
            groupsApi.endpoints.getGroupCustomerListFilters.initiate({
              sellerWorkspaceId: request?.sellerWorkspaceId,
            })
          );
        });
      },
    }),

    addGroupMember: builder.mutation<
      AddGroupMembersResponse,
      AddGroupMembersRequest
    >({
      query(arg) {
        const { groupId, body, ...params } = arg;
        return {
          url: `/hub/orgs/api/customer-group/${groupId}/members`,
          method: 'POST',
          params: params,
          body,
        };
      },
    }),

    deleteGroupMembers: builder.mutation<
      DeleteGroupMembersResponse,
      DeleteGroupMembersRequest
    >({
      query(arg) {
        const { groupId, body, ...params } = arg;
        return {
          url: `/hub/orgs/api/customer-group/${groupId}/members`,
          method: 'DELETE',
          params: params,
          body,
        };
      },
    }),

    getGroupCustomerListFilters: builder.query<any, any>({
      query(arg) {
        return {
          url: `/hub/orgs/api/customer-group/filters/${arg.sellerWorkspaceId}`,
          params: {
            sellerWorkspaceId: arg.sellerWorkspaceId,
          },
        };
      },
    }),
  }),
});

export const {
  useLazyGetAllGroupsQuery,
  useCreateGroupMutation,
  useUpdateGroupMutation,
  useMoveGroupMutation,
  useDeleteGroupMutation,
  useLazyGetGroupMembersQuery,
  useAddGroupMemberMutation,
  useDeleteGroupMembersMutation,
  useMoveGroupFolderMutation,
  useCreateGroupFolderMutation,
  useDeleteGroupFolderMutation,
  useRenameGroupFolderMutation,
  useLazyGetGroupCustomerListFiltersQuery,
} = groupsApi;
