import { FileObject } from '@zonofi/seller-rtk-store';
import { SHARED_SVGS } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';
import React from 'react';
import { ActionsMenu } from '../../../actions-menu/actions-menu';

interface FileListViewBodyItemProps {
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
  index: number;
  isSelected: boolean;
  item: FileObject;
}

export const FileListViewBodyItem: React.FC<FileListViewBodyItemProps> = ({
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
  index,
  isSelected,
  item,
}) => {
  const { documentType, id, name, subType, suffix, type } = item;
  return (
    <div
      className={`file-list-view-body-item primary-font-regular ${
        isSelected ? 'selected-file' : ''
      }`}
      draggable="true"
      onClick={(e) => handleItemClick(e, index, item.id)}
      onDoubleClick={() => {
        const { documentType, id, name, subType, suffix } = item;
        if (item?.type === 'folder') {
          handleFolderClick({
            documentType: documentType,
            id: id,
            name: name,
            subType: subType,
            suffix: suffix,
            type: 'folder',
          });
        } else {
          handleViewFile({
            documentType,
            id,
            name,
            subType,
            suffix,
            type: 'folder',
          });
        }
      }}
      onDragEnd={handleDragItemEnd}
      onDragStart={(e) => {
        handleDragItem(e, item);
      }}
      onDragOver={handleDragItemOver}
      onDrop={(e) => {
        e.preventDefault();
        handleDropItem(item);
      }}
    >
      <div className="file-list-view-body-item-column file-large-item">
        {item?.type === 'folder' ? (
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
      <div
        className="file-list-view-body-item-column file-small-item"
        style={{ paddingRight: '0px' }}
      >
        <ActionsMenu
          handleDelete={() =>
            handleDelete({
              documentType,
              id,
              name,
              subType,
              suffix,
              type,
            })
          }
          handleDownload={() =>
            handleDownloadFile({
              documentType,
              id,
              name,
              subType,
              suffix,
              type,
            })
          }
        />
      </div>
    </div>
  );
};
