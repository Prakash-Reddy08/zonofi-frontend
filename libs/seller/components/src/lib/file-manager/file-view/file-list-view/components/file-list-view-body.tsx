import React from 'react';
import { FileListViewBodyItem } from './file-list-view-body-item';

interface FileStructure {
  id: string;
  name: string;
  isDir: boolean;
}

interface FileListViewBodyProps {
  data: FileStructure[];
  handleDelete: (id: string, type: 'folder' | 'file') => void;
  handleDownloadFile: (id: string) => void;
  handleFolderClick: (name: string, id: string) => void;
  handleItemClick: (
    e: React.MouseEvent,
    clickedIndex: number,
    clickedId: string
  ) => void;
  handleOpenAddTags: () => void;
  handleViewFile: (id: string) => void;
  listRef: React.MutableRefObject<HTMLDivElement>;
  selectedIds: Set<string>;
  setFolderPrefix: (val: string) => void;
}

export const FileListViewBody: React.FC<FileListViewBodyProps> = ({
  data,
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
        const cleanId = item?.id.replace(/^\/+|\/+$/g, '');
        const folderId = item?.isDir ? `${cleanId}/` : cleanId;

        return (
          <FileListViewBodyItem
            folderId={folderId}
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
