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
  handleFolderClick: (name: string, id: string) => void;
  handleItemClick: (
    e: React.MouseEvent,
    clickedIndex: number,
    clickedId: string
  ) => void;
  listRef: React.MutableRefObject<HTMLDivElement>;
  selectedIds: Set<string>;
  setFolderPrefix: (val: string) => void;
}

export const FileListView: React.FC<FileListViewProps> = ({
  data,
  handleFolderClick,
  handleItemClick,
  listRef,
  selectedIds,
  setFolderPrefix,
}) => {
  return (
    <div className="file-list-view primary-font-regular">
      <FileListViewHeader />
      <FileListViewBody
        data={data}
        handleFolderClick={handleFolderClick}
        handleItemClick={handleItemClick}
        listRef={listRef}
        selectedIds={selectedIds}
        setFolderPrefix={setFolderPrefix}
      />
    </div>
  );
};
