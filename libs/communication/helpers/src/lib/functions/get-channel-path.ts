import { StoredFolder } from '@zonofi/seller-rtk-store';
import _ from 'lodash';

export const getChannelPath = (
  folders: { [id: string]: StoredFolder },
  parentId: string
): string[] => {
  if (!_.isEmpty(parentId)) {
    const folder = folders?.[parentId];
    const folderName = folder?.name;
    const newParent = folder?.parentId || '';
    return [...getChannelPath(folders, newParent), folderName];
  } else return [];
};
