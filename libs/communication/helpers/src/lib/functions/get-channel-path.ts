import { getAllFolders, store } from '@zonofi/seller-rtk-store';
import _ from 'lodash';

const folderList = getAllFolders(store.getState());

export const getChannelPath = (parentId: string): string[] => {
  if (!_.isEmpty(parentId)) {
    const folder = folderList[parentId];
    const folderName = folder.name;
    const newParent = folder.parentId || '';
    return [...getChannelPath(newParent), folderName];
  } else return [];
};
