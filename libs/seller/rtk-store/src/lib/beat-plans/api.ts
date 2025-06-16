import { Api } from '../api';

import {} from './model';

export const beatPlansApi = Api.injectEndpoints({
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
} = groupsApi;
