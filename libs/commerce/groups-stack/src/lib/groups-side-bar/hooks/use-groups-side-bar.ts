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
  DynamicSegmentRule,
  SegmentRule,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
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
  lastPath: string;
  foldersData: {
    data: FolderItem[];
    isLoading: boolean;
    isError: boolean;
  };
}
export interface StringBooleanObject {
  [key: string]: boolean;
}

export const useGroupsSideBar = (props: GroupSidebarProps) => {
  const { createGroupResponse, setWarningModal, lastPath, foldersData } = props;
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
  type ToastType =
    | 'createFolder'
    | 'renameFolder'
    | 'deleteFolder'
    | 'moveFolder'
    | 'moveGroup'
    | 'renameGroup'
    | 'deleteGroup';
  const [toastType, setToastType] = useState<ToastType>('createFolder');
  const [createSubFolderModalOpen, setCreateSubFolderModalOpen] =
    useState(false);
  const [collapseOpenState, setCollapseOpenState] =
    React.useState<StringBooleanObject>({});

  const workspaceId = useAppSelector(getWorkspaceId);

  const fetchAllGroups = () => {
    getAllGroups({
      sellerWorkspaceId: workspaceId,
      customerGroupTypes:
        lastPath === 'routes' ? ['ROUTE'] : ['CUSTOMER_LIFE_CYCLE', 'SEGMENT'],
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
    setToastType('moveFolder');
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
    setToastType('createFolder');
  };

  const onDeleteFolder = (payload: {
    folderId: string;
    type: CustomerGroupType;
  }) => {
    setWarningModal({
      open: true,
      heading: `Delete Folder`,
      description: `Are you sure you want to delete this  folder & added ${
        payload.type === 'ROUTE'
          ? 'Routes'
          : payload.type === 'CUSTOMER_LIFE_CYCLE'
            ? 'Group'
            : 'Segments'
      }?`,
      onClick: () => {
        deleteFolder({
          sellerWorkspaceId: workspaceId,
          folderId: payload.folderId,
        });
      },
      varient: 'delete',
    });
    setToastType('deleteFolder');
  };

  const onRenameFolder = (payload: { folderId: string; name: string }) => {
    renameFolder({
      sellerWorkspaceId: workspaceId,
      folderId: payload.folderId,
      body: {
        name: payload.name,
      },
    });
    setToastType('renameFolder');
  };

  const onRenameGroup = (payload: {
    groupId: string;
    name: string;
    type: CustomerGroupType;
    emojiId: string;
    isAutomatic?: boolean;
    customerGroupRules?: SegmentRule[];
  }) => {
    renameGroup({
      groupId: payload.groupId,
      sellerWorkspaceId: workspaceId,
      body: {
        name: payload.name,
        emojiId: payload.emojiId,
        customerGroupType: payload.type,
        isActive: true,
        isDefaultLifeCycle: false,
        isAutomatic: payload?.isAutomatic ?? false,
        customerGroupRules: payload?.customerGroupRules ?? [],
      },
    });
    setToastType('renameGroup');
  };

  const onDeleteGroup = (payload: {
    groupId: string;
    type: CustomerGroupType;
  }) => {
    setWarningModal({
      open: true,
      heading: `Delete ${
        payload.type === 'ROUTE'
          ? 'Route'
          : payload.type === 'CUSTOMER_LIFE_CYCLE'
            ? 'Group'
            : 'Segment'
      }`,
      description: `Are you sure you want to delete this added ${
        payload.type === 'ROUTE'
          ? 'Route'
          : payload.type === 'CUSTOMER_LIFE_CYCLE'
            ? 'Group'
            : 'Segment'
      }?`,
      onClick: () => {
        deleteGroup({
          groupId: payload.groupId,
          sellerWorkspaceId: workspaceId,
        });
      },
      varient: 'delete',
    });
    setToastType('deleteGroup');
  };

  const onMoveGroup = (payload: { groupId: string; parentId: string }) => {
    moveGroup({
      sellerWorkspaceId: workspaceId,
      groupId: payload.groupId,
      body: {
        parentId: payload.parentId,
      },
    });
    setToastType('moveGroup');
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

  const actions: Record<ToastType, { successMsg: string; errorMsg: string }> = {
    createFolder: {
      successMsg: 'Folder created successfully',
      errorMsg: 'Failed to create folder',
    },
    renameFolder: {
      successMsg: 'Folder renamed successfully',
      errorMsg: 'Failed to rename folder',
    },
    deleteFolder: {
      successMsg: 'Folder Deleted successfully',
      errorMsg: 'Failed to delete folder',
    },
    moveFolder: {
      successMsg: 'Folder moved successfully',
      errorMsg: 'Failed to move folder',
    },
    moveGroup: {
      successMsg: `${
        moveGroupRes?.data?.customerGroupType === 'ROUTE' ? 'Route' : 'Segment'
      } Moved successfully`,
      errorMsg: `Failed to move ${
        moveGroupRes?.data?.customerGroupType === 'ROUTE' ? 'Route' : 'Segment'
      }`,
    },
    renameGroup: {
      successMsg: `${
        renameGroupRes?.data?.customerGroupType === 'ROUTE'
          ? 'Route'
          : renameGroupRes?.data?.customerGroupType === 'CUSTOMER_LIFE_CYCLE'
            ? 'Group'
            : 'Segment'
      } renamed successfully`,
      errorMsg: `Failed to rename ${
        renameGroupRes?.data?.customerGroupType === 'ROUTE'
          ? 'Route'
          : renameGroupRes?.data?.customerGroupType === 'CUSTOMER_LIFE_CYCLE'
            ? 'Group'
            : 'Segment'
      }`,
    },
    deleteGroup: {
      successMsg: `${
        deleteGroupRes?.data?.customerGroupType
          ? deleteGroupRes?.data?.customerGroupType === 'ROUTE'
            ? 'Route'
            : renameGroupRes?.data?.customerGroupType === 'CUSTOMER_LIFE_CYCLE'
              ? 'Group'
              : 'Segment'
          : 'Group'
      } deleted successfully`,
      errorMsg: `Failed to delete ${
        deleteGroupRes?.data?.customerGroupType
          ? deleteGroupRes?.data?.customerGroupType === 'ROUTE'
            ? 'Route'
            : renameGroupRes?.data?.customerGroupType === 'CUSTOMER_LIFE_CYCLE'
              ? 'Group'
              : 'Segment'
          : 'Group'
      }`,
    },
  };

  useEffect(() => {
    if (
      createFolderRes?.isSuccess ||
      moveFolderRes?.isSuccess ||
      renameFolderRes?.isSuccess ||
      deleteFolderRes?.isSuccess ||
      moveFolderRes?.isSuccess ||
      moveGroupRes?.isSuccess ||
      renameGroupRes?.isSuccess ||
      deleteGroupRes?.isSuccess
    ) {
      onSuccess(actions[toastType].successMsg);
      fetchAllGroups();
    } else if (
      createFolderRes?.error ||
      moveFolderRes?.error ||
      renameFolderRes?.error ||
      deleteFolderRes?.error ||
      moveFolderRes?.error ||
      renameGroupRes?.error ||
      moveGroupRes?.error ||
      deleteGroupRes?.error
    ) {
      onFailure(actions[toastType].errorMsg);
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
      setFilteredFolders(filterFolderTree(foldersData?.data ?? [], searchText));
    } else {
      setFilteredFolders(null);
    }
  }, [searchText]);

  const finalData = {
    ...foldersData,
    data:
      filteredFolders &&
      filteredFolders &&
      !_.isNull(filteredFolders) &&
      !_.isEmpty(filteredFolders)
        ? filteredFolders
        : foldersData.data,
  };

  return {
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
    finalData,
  };
};
