import React from 'react';
import './file-list-view.scss';
import { FileListViewHeader } from './components';
import { FileListViewBody } from './components/file-list-view-body';
import { FileObject, FolderPath } from '@zonofi/seller-rtk-store';

interface FileListViewProps {
  data: FileObject[];
  folderPath: FolderPath;
  handleDelete: ({
    name,
    id,
    documentType,
    subType,
    suffix,
    type,
  }: FileObject) => void;
  handleDownloadFile: (id: string) => void;
  handleFolderClick?: ({
    name,
    id,
    documentType,
    subType,
    suffix,
  }: FileObject) => void;
  handleItemClick: (
    e: React.MouseEvent,
    clickedIndex: number,
    clickedId: string
  ) => void;
  handleOpenAddTags: () => void;
  handleViewFile: ({
    name,
    id,
    documentType,
    subType,
    suffix,
  }: FileObject) => void;
  listRef: React.MutableRefObject<HTMLDivElement>;
  selectedIds: Set<string>;
  setFolderPrefix: (val: string) => void;
}

export const FileListView: React.FC<FileListViewProps> = ({
  data,
  folderPath,
  handleDelete,
  handleDownloadFile,
  handleFolderClick,
  handleItemClick,
  handleOpenAddTags,
  handleViewFile,
  listRef,
  selectedIds,
  setFolderPrefix,
}) => {
  return (
    <div className="file-list-view primary-font-regular">
      <FileListViewHeader />
      <FileListViewBody
        data={data}
        folderPath={folderPath}
        handleDelete={handleDelete}
        handleDownloadFile={handleDownloadFile}
        handleFolderClick={handleFolderClick}
        handleItemClick={handleItemClick}
        handleOpenAddTags={handleOpenAddTags}
        handleViewFile={handleViewFile}
        listRef={listRef}
        selectedIds={selectedIds}
        setFolderPrefix={setFolderPrefix}
      />
    </div>
  );
};
