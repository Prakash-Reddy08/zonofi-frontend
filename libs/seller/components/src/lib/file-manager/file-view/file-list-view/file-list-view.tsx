import React from 'react';
import './file-list-view.scss';
import { FileListViewHeader } from './components';
import { FileListViewBody } from './components/file-list-view-body';

interface FileStructure {
  id: string;
  name: string;
  isDir: boolean;
}

interface FileListViewProps {
  data: FileStructure[];
  handleDelete: (id: string, type: 'folder' | 'file') => void;
  handleDownloadFile: (id: string) => void;
  handleFolderClick?: (name: string, id: string) => void;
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

export const FileListView: React.FC<FileListViewProps> = ({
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
    <div className="file-list-view primary-font-regular">
      <FileListViewHeader />
      <FileListViewBody
        data={data}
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
