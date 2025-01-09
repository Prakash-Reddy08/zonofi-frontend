import { Folder } from '@zonofi/seller-rtk-store';

export const getFolderPath = (
  folderId: string,
  allFolders: Folder[]
): string => {
  const findPath = (
    folders: Folder[],
    id: string,
    path: string[]
  ): string[] => {
    for (const folder of folders) {
      if (folder.id === id) {
        return [...path, folder.name];
      }
      if (folder.subFolders) {
        const result = findPath(folder.subFolders, id, [...path, folder.name]);
        if (result.length) return result;
      }
    }
    return [];
  };

  return findPath(allFolders, folderId, []).join('/');
};
