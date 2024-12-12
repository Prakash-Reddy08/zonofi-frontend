import React, { useCallback, useEffect, useState } from 'react';
import { IFolderOption } from '../views/about/components/creatable-folder-select';
import { IChannelDetails } from '../views/tab-navigation';
import {
  Folder,
  getSelectedPrincipalAccount,
  getUserData,
  getWorkspaceId,
  useAppSelector,
  useCreateFolderMutation,
  useLazyGetFoldersQuery,
} from '@zonofi/seller-rtk-store';

interface UseChannelCreationParams {
  setChannelDetails: React.Dispatch<React.SetStateAction<IChannelDetails>>;
}
export const useChannelCreation = ({
  setChannelDetails,
}: UseChannelCreationParams) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const inviteId = useAppSelector(getUserData).inviteId;
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

  const [getFoldersAPI, getFoldersAPIResponse] = useLazyGetFoldersQuery();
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
    (data: Folder[] | undefined): IFolderOption[] => {
      if (!data || !data.length) return [];
      return data.map((folder) => {
        const folderData: IFolderOption = {
          label: folder.name,
          value: folder.id,
        };
        if (
          !folder.parentId &&
          folder.subFolders &&
          folder.subFolders.length > 0
        ) {
          folderData['children'] = prepareFolderOptions(
            folder?.subFolders || []
          );
        }
        return folderData;
      });
    },
    []
  );
  const organizeFolders = useCallback((folders: Folder[]): Folder[] => {
    const folderMap = new Map<string, Folder>();
    folders.forEach((folder) => {
      folderMap.set(folder.id, { ...folder, subFolders: [] });
    });
    const result: Folder[] = [];

    folders.forEach((folder) => {
      if (folder.parentId) {
        const parent = folderMap.get(folder.parentId);
        if (parent) {
          parent.subFolders?.push(folderMap.get(folder.id)!);
        }
      } else {
        result.push(folderMap.get(folder.id)!);
      }
    });

    return result;
  }, []);
  const handleCreateFolder = (name: string) => {
    createFolderAPI({
      workspaceId: workspaceId,
      inviteId,
      body: {
        name,
        parentId: '',
        sellerWorkspaceId:
          selectedPrincipal?.workspaceId === ''
            ? workspaceId
            : selectedPrincipal?.workspaceId,
      },
    });
  };
  useEffect(() => {
    if (workspaceId) {
      getFoldersAPI({
        sellerWorkspaceId: workspaceId,
        principalWorkspaceId: workspaceId,
        workspaceId,
        inviteId,
      });
    }
  }, [getFoldersAPI, inviteId, workspaceId]);

  useEffect(() => {
    if (getFoldersAPIResponse.isSuccess && getFoldersAPIResponse.data) {
      const folders = organizeFolders(getFoldersAPIResponse.data);
      setFolderOptions(prepareFolderOptions(folders));
    }
  }, [getFoldersAPIResponse, organizeFolders, prepareFolderOptions]);

  useEffect(() => {
    if (createFolderAPIResponse.isSuccess) {
      getFoldersAPI({
        sellerWorkspaceId: workspaceId,
        principalWorkspaceId: workspaceId,
        workspaceId,
        inviteId,
      });
    }
  }, [createFolderAPIResponse, getFoldersAPI, inviteId, workspaceId]);

  return {
    handleFolderChange,
    handleIconChange,
    handleFormDataChange,
    folderOptions,
    handleCreateFolder,
  };
};
