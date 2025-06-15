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
  FolderItem,
} from '@zonofi/seller-rtk-store';
interface GroupSidebarProps {
  createGroupResponse: any;
  setWarningModal: React.Dispatch<
    React.SetStateAction<{
      open: boolean;
      heading: string;
      description: string;
      onClick: () => void;
      varient: string;
    }>
  >;
}
export interface StringBooleanObject {
  [key: string]: boolean;
}

export const useGroupsSideBar = (props: GroupSidebarProps) => {
  const { createGroupResponse, setWarningModal } = props;
  const [getAllGroups, allGroupsResponse] = useLazyGetAllGroupsQuery();
  const [moveFolder, moveFolderRes] = useMoveGroupFolderMutation();
  const [createFolder, createFolderRes] = useCreateGroupFolderMutation();
  const [deleteFolder, deleteFolderRes] = useDeleteGroupFolderMutation();
  const [renameFolder, renameFolderRes] = useRenameGroupFolderMutation();
  const [moveGroup, moveGroupRes] = useMoveGroupMutation();
  const [renameGroup, renameGroupRes] = useUpdateGroupMutation();
  const [deleteGroup, deleteGroupRes] = useDeleteGroupMutation();
  const [filteredFolders, setFilteredFolders] = useState<FolderItem[] | null>(
    null
  );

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

  const onDeleteFolder = (payload: {
    folderId: string;
    type: CustomerGroupType;
  }) => {
    setWarningModal({
      open: true,
      heading: `Delete Folder`,
      description: `Are you sure you want to delete this  folder & added ${
        payload.type === 'ROUTE' ? 'Routes' : 'Segments'
      }?`,
      onClick: () => {
        deleteFolder({
          sellerWorkspaceId: workspaceId,
          folderId: payload.folderId,
        });
      },
      varient: 'delete',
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

  const onDeleteGroup = (payload: {
    groupId: string;
    type: CustomerGroupType;
  }) => {
    setWarningModal({
      open: true,
      heading: `Delete ${payload.type === 'ROUTE' ? 'Route' : 'Segment'}`,
      description: `Are you sure you want to delete this added ${
        payload.type === 'ROUTE' ? 'Route' : 'Segment'
      }?`,
      onClick: () => {
        deleteGroup({
          groupId: payload.groupId,
          sellerWorkspaceId: workspaceId,
        });
      },
      varient: 'delete',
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

  const filterFolderTree = (
    nodes: FolderItem[],
    term: string
  ): FolderItem[] => {
    const lower = term.toLowerCase();
    return nodes
      .map((node) => {
        const folderMatches = node.name.toLowerCase().includes(lower);
        const matchedGroups = node.customerGroups.filter((g) =>
          g.name.toLowerCase().includes(lower)
        );
        const childMatches = filterFolderTree(node.subFolders, term);

        if (folderMatches) {
          return node;
        }

        if (matchedGroups.length || childMatches.length) {
          return {
            ...node,
            customerGroups: matchedGroups,
            subFolders: childMatches,
          };
        }
        return null;
      })
      .filter((n): n is FolderItem => n !== null);
  };

  useEffect(() => {
    if (searchText.trim()) {
      setFilteredFolders(
        filterFolderTree(allGroupsResponse?.data?.folders ?? [], searchText)
      );
    } else {
      setFilteredFolders(null);
    }
  }, [searchText]);

  const foldersData = {
    data: filteredFolders ?? (allGroupsResponse?.data?.folders || []),
    isLoading: allGroupsResponse?.isLoading,
    isError: allGroupsResponse?.isError,
  };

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
