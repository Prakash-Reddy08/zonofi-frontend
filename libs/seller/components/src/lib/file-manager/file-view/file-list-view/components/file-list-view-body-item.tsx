import { SHARED_SVGS } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';
import React from 'react';

interface FileStructure {
  id: string;
  name: string;
  isDir: boolean;
}

interface FileListViewBodyItemProps {
  folderId: string;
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
  index: number;
  isSelected: boolean;
  item: FileStructure;
  selectedIds: Set<string>;
  setFolderPrefix: (val: string) => void;
}

export const FileListViewBodyItem: React.FC<FileListViewBodyItemProps> = ({
  folderId,
  handleDelete,
  handleDownloadFile,
  handleFolderClick,
  handleItemClick,
  handleOpenAddTags,
  handleViewFile,
  index,
  isSelected,
  item,
  selectedIds,
  setFolderPrefix,
}) => {
  return (
    <div
      className={`file-list-view-body-item primary-font-regular ${
        isSelected ? 'selected-file' : ''
      }`}
      onClick={(e) => handleItemClick(e, index, item.id)}
      onDoubleClick={() => {
        if (item?.isDir) {
          setFolderPrefix(folderId);
          handleFolderClick(item?.name, folderId);
        } else {
          handleViewFile(item.id);
        }
      }}
    >
      <div className="file-list-view-body-item-column file-large-item">
        {item?.isDir ? (
          <div className="folder-name">
            <SHARED_SVGS.FileIconComponent className="folder-name-icon" />
            <span className="folder-name-text">{item?.name}</span>
          </div>
        ) : (
          <div className="file-name">
            <SHARED_SVGS.ImageIconColor className="file-name-icon" />
            <span className="file-name-text">{item?.name}</span>
          </div>
        )}
      </div>
      <div
        className="file-list-view-body-item-column file-normal-item"
        onClick={(e) => {
          e.stopPropagation();
        }}
        onDoubleClick={(e) => {
          e.stopPropagation();
        }}
      >
        <ZoButton
          onClick={(e) => {
            e.stopPropagation();
            handleOpenAddTags();
          }}
          startIcon={<img src={SHARED_SVGS.Plus} alt="" />}
          label={'Add'}
          className="add-btn"
        />
      </div>
      <div className="file-list-view-body-item-column file-normal-item">
        <span className="file-type">Folder</span>
      </div>
      <div className="file-list-view-body-item-column file-normal-item">
        <span className="modified-on">10/07/2025</span>
      </div>
      <div className="file-list-view-body-item-column file-small-item">
        <img
          src={SHARED_SVGS.DownloadIcon}
          alt=""
          className="item-icon"
          onClick={(e) => {
            e.stopPropagation();
            handleDownloadFile(item?.id);
          }}
        />
      </div>
    </div>
  );
};
