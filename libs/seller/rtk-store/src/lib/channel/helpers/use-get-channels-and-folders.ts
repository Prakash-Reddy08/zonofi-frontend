import { ChannelListResponse, Folder, StoredFolder } from '../model';

export const getChannelsAndFolders = (data: ChannelListResponse) => {
  const convertFolderToStoredFolder = (folder: Folder): StoredFolder => ({
    ...folder,
    channels: folder.channels?.map((channel) => channel.id) || [],
    subFolders: folder.subFolders?.map(convertFolderToStoredFolder),
  });

  const getFolders = (
    folders: Folder[] | undefined,
    parentId: string | null = null
  ): Folder[] => {
    if (!folders) return [];

    return folders.flatMap((folder) => [
      { ...folder, parentId },
      ...getFolders(folder.subFolders, folder.id),
    ]);
  };

  const { folders, rootChannels } = data;
  const allFolders = getFolders(folders);
  const storedFolders = allFolders.map(convertFolderToStoredFolder);
  const nestedChannels = allFolders.flatMap((folder) => folder.channels || []);
  const allChannels = [...nestedChannels, ...rootChannels];

  return { folders: storedFolders, channels: allChannels };
};
