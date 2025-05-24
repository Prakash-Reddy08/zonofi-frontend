import React from 'react';
import { FileListViewBodyItem } from './file-list-view-body-item';

interface FileStructure {
  id: string;
  name: string;
  isDir: boolean;
}

interface FileListViewBodyProps {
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

export const FileListViewBody: React.FC<FileListViewBodyProps> = ({
  data,
  handleFolderClick,
  handleItemClick,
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
            handleFolderClick={handleFolderClick}
            handleItemClick={handleItemClick}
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
