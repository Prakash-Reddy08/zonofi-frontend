import React, { useEffect, useState } from 'react';
import {
  getWorkspaceId,
  useAppSelector,
  useLazyGetAllGroupsQuery,
  useMoveGroupFolderMutation,
  useCreateGroupFolderMutation,
  useDeleteGroupFolderMutation,
  useRenameGroupFolderMutation,
  CustomerGroupType,
  useMoveGroupMutation,
  useUpdateGroupMutation,
  useDeleteGroupMutation,
} from '@zonofi/seller-rtk-store';
interface GroupSidebarProps {
  createGroupResponse: any;
}
export interface StringBooleanObject {
  [key: string]: boolean;
}

export const useGroupsSideBar = (props: GroupSidebarProps) => {
  const { createGroupResponse } = props;
  const [getAllGroups, allGroupsResponse] = useLazyGetAllGroupsQuery();
  const [moveFolder, moveFolderRes] = useMoveGroupFolderMutation();
  const [createFolder, createFolderRes] = useCreateGroupFolderMutation();
  const [deleteFolder, deleteFolderRes] = useDeleteGroupFolderMutation();
  const [renameFolder, renameFolderRes] = useRenameGroupFolderMutation();
  const [moveGroup, moveGroupRes] = useMoveGroupMutation();
  const [renameGroup, renameGroupRes] = useUpdateGroupMutation();
  const [deleteGroup, deleteGroupRes] = useDeleteGroupMutation();

  const [searchText, setSearchText] = useState('');
  const [createFolderModalOpen, setCreateFolderModalOpen] = useState(false);
  const [createSubFolderModalOpen, setCreateSubFolderModalOpen] =
    useState(false);
  const [collapseOpenState, setCollapseOpenState] =
    React.useState<StringBooleanObject>({});

  const workspaceId = useAppSelector(getWorkspaceId);

  const fetchAllGroups = () => {
    getAllGroups({
      sellerWorkspaceId: workspaceId,
    });
  };

  useEffect(() => {
    fetchAllGroups();
  }, []);

  const onMoveFolder = (payload: { parentId: string; folderId: string }) => {
    moveFolder({
      sellerWorkspaceId: workspaceId,
      folderId: payload.folderId,
      body: {
        parentId: payload.parentId,
      },
    });
  };

  const onCreateFolder = (payload: {
    name: string;
    parentId: string | null;
    type: CustomerGroupType;
  }) => {
    createFolder({
      sellerWorkspaceId: workspaceId,
      body: {
        name: payload?.name,
        parentId: payload?.parentId,
        workspaceId,
        type: payload?.type,
      },
    });
  };

  const onDeleteFolder = (payload: { folderId: string }) => {
    deleteFolder({
      sellerWorkspaceId: workspaceId,
      folderId: payload.folderId,
    });
  };

  const onRenameFolder = (payload: { folderId: string; name: string }) => {
    renameFolder({
      sellerWorkspaceId: workspaceId,
      folderId: payload.folderId,
      body: {
        name: payload.name,
      },
    });
  };

  const onRenameGroup = (payload: {
    groupId: string;
    name: string;
    type: CustomerGroupType;
    emojiId: string;
  }) => {
    renameGroup({
      groupId: payload.groupId,
      sellerWorkspaceId: workspaceId,
      body: {
        name: payload.name,
        emojiId: payload.emojiId,
        customerGroupType: payload.type,
      },
    });
  };

  const onDeleteGroup = (payload: { groupId: string }) => {
    deleteGroup({
      groupId: payload.groupId,
      sellerWorkspaceId: workspaceId,
    });
  };

  const onMoveGroup = (payload: { groupId: string; parentId: string }) => {
    moveGroup({
      sellerWorkspaceId: workspaceId,
      groupId: payload.groupId,
      body: {
        parentId: payload.parentId,
      },
    });
  };

  useEffect(() => {
    if (
      createFolderRes?.isSuccess ||
      moveFolderRes?.isSuccess ||
      renameFolderRes?.isSuccess ||
      deleteFolderRes?.isSuccess
    ) {
      fetchAllGroups();
    }
  }, [createFolderRes, deleteFolderRes, renameFolderRes, moveFolderRes]);

  useEffect(() => {
    if (
      moveGroupRes?.isSuccess ||
      renameGroupRes?.isSuccess ||
      deleteGroupRes?.isSuccess
    ) {
      fetchAllGroups();
    }
  }, [moveGroupRes, renameGroupRes, deleteGroupRes]);

  useEffect(() => {
    if (createGroupResponse?.isSuccess) {
      fetchAllGroups();
    }
  }, [createGroupResponse]);

  const foldersData = {
    data: allGroupsResponse?.data?.folders ?? [],
    isLoading: allGroupsResponse?.isLoading,
    isError: allGroupsResponse?.isError,
  };

  useEffect(() => {
    if (allGroupsResponse?.data && allGroupsResponse?.isSuccess) {
      if (allGroupsResponse?.data?.folders?.length === 0) {
        onCreateFolder({
          name: 'Routes',
          parentId: null,
          type: 'ROUTE',
        });
        onCreateFolder({
          name: 'Segments',
          parentId: null,
          type: 'SEGMENT',
        });
      }
    }
  }, [allGroupsResponse]);

  return {
    foldersData,
    onCreateFolder,
    onMoveFolder,
    onDeleteFolder,
    onRenameFolder,
    onRenameGroup,
    onMoveGroup,
    onDeleteGroup,
    searchText,
    setSearchText,
    createFolderModalOpen,
    setCreateFolderModalOpen,
    createSubFolderModalOpen,
    setCreateSubFolderModalOpen,
    collapseOpenState,
    setCollapseOpenState,
  };
};
