import React, { useCallback, useEffect } from 'react';
import { FileListViewBodyItem } from './file-list-view-body-item';
import { FileObject } from '@zonofi/seller-rtk-store';
import { SHARED_LOTTIES } from '@zonofi/shared';
import { Player } from '@lottiefiles/react-lottie-player';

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
  handleLoadMore: () => void;
  handleOpenAddTags: () => void;
  handleViewFile: ({
    name,
    id,
    documentType,
    subType,
    suffix,
  }: FileObject) => void;
  isLoadingMore: boolean;
  listRef: React.MutableRefObject<HTMLDivElement>;
  nextToken?: string;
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
  handleLoadMore,
  handleOpenAddTags,
  handleViewFile,
  isLoadingMore,
  listRef,
  nextToken,
  selectedIds,
}) => {
  const handleScroll = useCallback(() => {
    if (!listRef.current || !nextToken || isLoadingMore) return;

    const { scrollTop, scrollHeight, clientHeight } = listRef.current;
    const threshold = 100;

    if (scrollTop + clientHeight >= scrollHeight - threshold) {
      handleLoadMore();
    }
  }, [nextToken, isLoadingMore, handleLoadMore, listRef]);

  useEffect(() => {
    const listElement = listRef.current;
    if (!listElement) return null;

    listElement.addEventListener('scroll', handleScroll);

    return () => {
      listElement.removeEventListener('scroll', handleScroll);
    };
  }, [handleScroll, listRef]);

  return (
    <div className="file-list-view-body" ref={listRef}>
      {data?.map((item, index) => {
        const isSelected = selectedIds.has(item.id);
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
      {isLoadingMore && (
        <div className="file-list-view-body-loading">
          <Player src={SHARED_LOTTIES.LoadingmoreLottie} loop autoplay />
        </div>
      )}
    </div>
  );
};
