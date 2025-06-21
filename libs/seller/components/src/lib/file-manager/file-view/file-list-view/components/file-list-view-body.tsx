import React from 'react';
import { FileListViewBodyItem } from './file-list-view-body-item';
import { FileObject } from '@zonofi/seller-rtk-store';

interface FileListViewBodyProps {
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
  handleFolderClick: ({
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

export const FileListViewBody: React.FC<FileListViewBodyProps> = ({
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
    <div className="file-list-view-body" ref={listRef}>
      {data?.map((item, index) => {
        const isSelected = selectedIds.has(item.id);
        // const cleanId = item?.id.replace(/^\/+|\/+$/g, '');
        // const folderId = item?.isDir ? `${cleanId}/` : cleanId;

        return (
          <FileListViewBodyItem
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
            index={index}
            isSelected={isSelected}
            item={item}
          />
        );
      })}
    </div>
  );
};
