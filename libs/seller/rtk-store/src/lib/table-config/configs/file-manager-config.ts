import { ColumnConfig, FileManagerColumnKey } from '../model';

export const FileManagerConfig: Record<FileManagerColumnKey, ColumnConfig> = {
  name: {
    name: 'Name',
    isComponent: true,
  },
  tags: {
    name: 'Tags',
    isComponent: true,
  },
  fileType: {
    name: 'File Type',
    isComponent: true,
  },
  modifiedOn: {
    name: 'Modified On',
  },
  actions: {
    name: 'Actions',
    isComponent: true,
    alignment: 'flex-end',
  },
};
