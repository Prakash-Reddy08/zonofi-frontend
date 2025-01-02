import React, { useCallback, useEffect, useState } from 'react';
import { IFolderOption } from '../views/about/components/creatable-folder-select';
import { IChannelDetails } from '../views/tab-navigation';
import {
  actionToastContent,
  dispatch,
  Folder,
  getSelectedPrincipalAccount,
  getUserData,
  getWorkspaceId,
  MultiToastType,
  updateActionToastData,
  useAppSelector,
  useCreateFolderMutation,
  useLazyGetChannelsQuery,
} from '@zonofi/seller-rtk-store';

interface UseChannelCreationParams {
  setChannelDetails: React.Dispatch<React.SetStateAction<IChannelDetails>>;
  folderId?: string;
}
export const useChannelCreation = ({
  setChannelDetails,
  folderId,
}: UseChannelCreationParams) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const inviteId = useAppSelector(getUserData).inviteId;
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

  const [getChannelsAPI, getChannelsAPIResponse] = useLazyGetChannelsQuery();
  const [createFolderAPI, createFolderAPIResponse] = useCreateFolderMutation();
  const [folderOptions, setFolderOptions] = useState<IFolderOption[]>([]);
  const handleFormDataChange = ({
    name,
    value,
  }: {
    name: keyof IChannelDetails;
    value: string;
  }) => {
    setChannelDetails((prev) => {
      return {
        ...prev,
        [name]: value,
      };
    });
  };

  const handleFolderChange = (option: IFolderOption) => {
    setChannelDetails((prev) => {
      return {
        ...prev,
        folder: option,
      };
    });
  };
  const handleIconChange = (id: string) => {
    handleFormDataChange({ name: 'emojiId', value: id });
  };

  const prepareFolderOptions = useCallback(
    (
      data: Folder[] | undefined,
      isParent = true,
      level = 1
    ): IFolderOption[] => {
      if (!data || !data.length) return [];
      return data.map((folder) => {
        const folderData: IFolderOption = {
          label: folder.name,
          value: folder.id,
          isParent,
          level,
        };
        if (folder.subFolders && folder.subFolders.length > 0) {
          folderData['children'] = prepareFolderOptions(
            folder?.subFolders || [],
            false,
            ++level
          );
        }
        return folderData;
      });
    },
    []
  );
  const handleClearFolderSelection = () => {
    setChannelDetails((prev) => {
      return {
        ...prev,
        folder: { label: '', value: '', level: 0 },
      };
    });
  };
  const handleCreateFolder = async (name: string, parentId: string) => {
    await createFolderAPI({
      workspaceId: workspaceId,
      inviteId,
      body: {
        name,
        parentId: parentId,
        sellerWorkspaceId:
          selectedPrincipal?.workspaceId === ''
            ? workspaceId
            : selectedPrincipal?.workspaceId,
      },
    });
    const actionToastContentData = actionToastContent({
      actionPerformed: 'created',
      entity: 'folder',
    });
    dispatch(
      updateActionToastData({
        visibility: true,
        title: actionToastContentData.title,
        description: `Folder "${name}" has been successfully created`,
        type: MultiToastType.SUCCESS,
      })
    );
  };
  useEffect(() => {
    if (workspaceId) {
      getChannelsAPI({
        sellerWorkspaceId: workspaceId,
        principalWorkspaceId: workspaceId,
        workspaceId,
        inviteId,
      });
    }
  }, [inviteId, workspaceId]);
  const findFolder = useCallback(
    (folderId: string, folders: Folder[]): Folder | undefined => {
      for (const folder of folders) {
        if (folder.id === folderId) {
          return folder;
        }
        if (folder.subFolders) {
          const found: Folder | undefined = findFolder(
            folderId,
            folder.subFolders
          );
          if (found) {
            return found;
          }
        }
      }
    },
    []
  );
  useEffect(() => {
    if (getChannelsAPIResponse.isSuccess && getChannelsAPIResponse.data) {
      if (folderId) {
        const section = findFolder(
          folderId,
          getChannelsAPIResponse.data.folders
        );
        setFolderOptions(prepareFolderOptions(section?.subFolders || []));
      } else {
        setFolderOptions(
          prepareFolderOptions(getChannelsAPIResponse.data.folders || [])
        );
      }
    }
  }, [getChannelsAPIResponse, prepareFolderOptions]);
  useEffect(() => {
    if (createFolderAPIResponse.isSuccess) {
      getChannelsAPI({
        sellerWorkspaceId: workspaceId,
        principalWorkspaceId: workspaceId,
        workspaceId,
        inviteId,
      });
    }
  }, [createFolderAPIResponse, inviteId, workspaceId]);

  return {
    handleFolderChange,
    handleIconChange,
    handleFormDataChange,
    folderOptions,
    handleCreateFolder,
    handleClearFolderSelection,
    isCreatingFolder: createFolderAPIResponse.isLoading,
  };
};
