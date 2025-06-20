import React from 'react';
import { FileListViewBodyItem } from './file-list-view-body-item';
import { FileObject, FolderPath } from '@zonofi/seller-rtk-store';

interface FileListViewBodyProps {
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
  setFolderPrefix: (val: string) => void;
}

export const FileListViewBody: React.FC<FileListViewBodyProps> = ({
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
    <div className="file-list-view-body" ref={listRef}>
      {data?.map((item, index) => {
        const isSelected = selectedIds.has(item.id);
        // const cleanId = item?.id.replace(/^\/+|\/+$/g, '');
        // const folderId = item?.isDir ? `${cleanId}/` : cleanId;

        return (
          <FileListViewBodyItem
            folderPath={folderPath}
            handleDelete={handleDelete}
            handleDownloadFile={handleDownloadFile}
            handleFolderClick={handleFolderClick}
            handleItemClick={handleItemClick}
            handleOpenAddTags={handleOpenAddTags}
            handleViewFile={handleViewFile}
            index={index}
            isSelected={isSelected}
            item={item}
            selectedIds={selectedIds}
            setFolderPrefix={setFolderPrefix}
          />
        );
      })}
    </div>
  );
};
