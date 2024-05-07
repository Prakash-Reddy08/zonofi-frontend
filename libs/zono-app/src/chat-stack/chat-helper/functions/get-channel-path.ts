import { StoredFolder } from '@zonofi/seller-rtk-store';
import _ from 'lodash';

export const getChannelPath = (
  folders: { [id: string]: StoredFolder },
  parentId: string
): string[] => {
  const folder = folders[parentId];
  if (!_.isEmpty(parentId) && folder) {
    const folderName = folder.name;
    const newParent = folder.parentId || '';
    return [...getChannelPath(folders, newParent), folderName];
  } else return [];
};

export const getChannelPathMetaData = (
  folders: { [id: string]: StoredFolder },
  parentId: string
): StoredFolder[] => {
  const folder = folders[parentId];
  if (!_.isEmpty(parentId) && folder) {
    const newParent = folder.parentId || '';
    return [...getChannelPathMetaData(folders, newParent), folder];
  } else return [];
};
