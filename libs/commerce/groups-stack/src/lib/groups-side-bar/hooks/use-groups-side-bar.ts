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
  dispatch,
  updateActionToastData,
  MultiToastType,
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
  onCreateGroup: (payload: {
    name: string;
    emojiId: string;
    customerGroupType: CustomerGroupType;
    parentId?: string;
  }) => void;
}
export interface StringBooleanObject {
  [key: string]: boolean;
}

export const useGroupsSideBar = (props: GroupSidebarProps) => {
  const { createGroupResponse, setWarningModal, onCreateGroup } = props;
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
    })
      .unwrap()
      .then((res) => {
        if (res?.folders?.length === 0) {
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

  const onSuccess = (text: string) =>
    dispatch(
      updateActionToastData({
        visibility: true,
        title: text,
        description: '',
        type: MultiToastType.SUCCESS,
      })
    );

  const onFailure = (text: string) =>
    dispatch(
      updateActionToastData({
        visibility: true,
        title: text,
        description: '',
        type: MultiToastType.ERROR,
      })
    );

  useEffect(() => {
    const actions = [
      {
        res: createFolderRes,
        successMsg: 'Folder created successfully',
        errorMsg: 'Failed to create folder',
      },
      {
        res: renameFolderRes,
        successMsg: 'Folder renamed successfully',
        errorMsg: 'Failed to rename folder',
      },
      {
        res: deleteFolderRes,
        successMsg: 'Folder Deleted successfully',
        errorMsg: 'Failed to delete folder',
      },
      {
        res: moveFolderRes,
        successMsg: 'Folder moved successfully',
        errorMsg: 'Failed to move folder',
      },
      {
        res: moveGroupRes,
        successMsg: `${
          moveGroupRes?.data?.customerGroupType === 'ROUTE'
            ? 'Route'
            : 'Segment'
        } Moved successfully`,
        errorMsg: `Failed to move ${
          moveGroupRes?.data?.customerGroupType === 'ROUTE'
            ? 'Route'
            : 'Segment'
        }`,
      },
      {
        res: renameGroupRes,
        successMsg: `${
          renameGroupRes?.data?.customerGroupType === 'ROUTE'
            ? 'Route'
            : 'Segment'
        } renamed successfully`,
        errorMsg: `Failed to rename ${
          renameGroupRes?.data?.customerGroupType === 'ROUTE'
            ? 'Route'
            : 'Segment'
        }`,
      },
      {
        res: deleteGroupRes,
        successMsg: `${
          deleteGroupRes?.data?.customerGroupType
            ? deleteGroupRes?.data?.customerGroupType === 'ROUTE'
              ? 'Route'
              : 'Segment'
            : 'Group'
        } deleted successfully`,
        errorMsg: `Failed to delete ${
          deleteGroupRes?.data?.customerGroupType
            ? deleteGroupRes?.data?.customerGroupType === 'ROUTE'
              ? 'Route'
              : 'Segment'
            : 'Group'
        }`,
      },
    ];

    for (const { res, successMsg, errorMsg } of actions) {
      if (res?.isSuccess) {
        onSuccess(successMsg);
        fetchAllGroups();
        break;
      }
      if (res?.isError) {
        onFailure(errorMsg);
        break;
      }
    }
  }, [
    createFolderRes,
    renameFolderRes,
    deleteFolderRes,
    moveFolderRes,
    moveGroupRes,
    renameGroupRes,
    deleteGroupRes,
  ]);

  useEffect(() => {
    if (
      createFolderRes?.isSuccess &&
      createFolderRes?.data &&
      createFolderRes?.data?.name === 'Segments' &&
      createFolderRes?.data?.type === 'SEGMENT'
    ) {
      onCreateGroup({
        name: 'Newly Acquired Leads',
        emojiId: '🆕',
        customerGroupType: 'SEGMENT',
        parentId: createFolderRes?.data?.parentId,
      });
    }
  }, [createFolderRes]);

  useEffect(() => {
    if (createGroupResponse?.isSuccess) {
      fetchAllGroups();
    }
  }, [createGroupResponse]);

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
