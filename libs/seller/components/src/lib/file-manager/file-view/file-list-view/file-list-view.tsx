import React from 'react';
import './file-list-view.scss';
import { FileListViewHeader } from './components';
import { FileListViewBody } from './components/file-list-view-body';
import { FileObject } from '@zonofi/seller-rtk-store';

interface FileListViewProps {
  data: FileObject[];
  handleDelete: ({
    name,
    id,
    documentType,
    subType,
    suffix,
    type,
  }: FileObject) => void;
  handleDownloadFile: ({
    name,
    id,
    documentType,
    subType,
    suffix,
  }: FileObject) => void;
  handleDragItem: (
    e: React.DragEvent<HTMLDivElement>,
    fileObject: FileObject
  ) => void;
  handleDragItemEnd: (event: React.DragEvent<HTMLDivElement>) => void;
  handleDragItemOver: (event: React.DragEvent<HTMLDivElement>) => void;
  handleDropItem: (fileObject: FileObject) => void;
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
}

export const FileListView: React.FC<FileListViewProps> = ({
  data,
  handleDelete,
  handleDownloadFile,
  handleDragItem,
  handleDragItemEnd,
  handleDragItemOver,
  handleDropItem,
  handleFolderClick,
  handleItemClick,
  handleOpenAddTags,
  handleViewFile,
  listRef,
  selectedIds,
}) => {
  return (
    <div className="file-list-view primary-font-regular">
      <FileListViewHeader />
      <FileListViewBody
        data={data}
        handleDelete={handleDelete}
        handleDownloadFile={handleDownloadFile}
        handleDragItem={handleDragItem}
        handleDragItemEnd={handleDragItemEnd}
        handleDragItemOver={handleDragItemOver}
        handleDropItem={handleDropItem}
        handleFolderClick={handleFolderClick}
        handleItemClick={handleItemClick}
        handleOpenAddTags={handleOpenAddTags}
        handleViewFile={handleViewFile}
        listRef={listRef}
        selectedIds={selectedIds}
      />
    </div>
  );
};
