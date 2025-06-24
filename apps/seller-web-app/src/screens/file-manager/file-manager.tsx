import React from 'react';
import './file-manager.scss';
import {
  EmptyViewNew,
  SHARED_PNGS,
  SHARED_SVGS,
  TableSkeleton,
} from '@zonofi/shared';
import { ZoToast } from '@zonofi/zo-components';
import { Skeleton } from '@mui/material';
import { isEmpty } from 'lodash';
import { CustomHeader } from '@zonofi/seller-design-system';
import {
  CreateFolderPopup,
  DragAndDrop,
  FileListView,
  AddNewDropdown,
} from '@zonofi/seller-components';
import { useZoFileManager } from './hooks/use-file-manager';

export const FileManager: React.FC = () => {
  const {
    baseFoldersContent,
    baseFolderPath,
    breadCrumbs,
    createFolderOpen,
    dragActive,
    folderName,
    foldersContent,
    handleCreateFolder,
    handleCrumbClick,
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
    handleUploadFile,
    handleUploadFolder,
    handleViewFile,
    isBaseLoading,
    isCreatingFolder,
    isDataLoading,
    isFileUploading,
    isLoadingMore,
    listRef,
    nextToken,
    // onDragLeave,
    // onDragOver,
    // onDropFiles,
    onPopupClose,
    onPopupOpen,
    selectedIds,
    setBaseFolderPath,
    setBreadCrumbs,
    setFolderName,
    toastObj,
  } = useZoFileManager();

  return (
    <div
      className="file-manager primary-font-regular"
      // onDragOver={onDragOver}
      // onDrop={onDropFiles}
      // onDragLeave={onDragLeave}
    >
      <div className="file-manager-header">
        <span className="file-manager-header-heading primary-font-semibold">
          Drive
        </span>
      </div>
      <div className="file-manager-body">
        <div className="file-manager-body-left-section">
          {isBaseLoading
            ? Array.from({ length: 6 }).map((_, index) => {
                return (
                  <Skeleton
                    sx={{ height: '60px' }}
                    animation="wave"
                    key={index}
                  />
                );
              })
            : [
                {
                  id: 'drive/',
                  name: 'drive',
                  documentType: 'drive',
                  isDir: true,
                },
                ...(baseFoldersContent || []),
              ].map((item) => {
                return (
                  <div
                    className={`file-manager-body-left-section-item ${
                      baseFolderPath?.id === item?.id ? 'selected-item' : ''
                    }`}
                    onClick={() => {
                      const { id, documentType, name } = item;
                      setBreadCrumbs([
                        { id, documentType, name, type: 'folder' },
                      ]);
                      if (baseFolderPath?.id !== id) {
                        handleFolderClick({
                          documentType: documentType,
                          id: id,
                          name: name,
                          type: 'folder',
                        });
                      }
                      setBaseFolderPath({
                        id,
                        documentType,
                        name,
                        type: 'folder',
                      });
                    }}
                  >
                    <SHARED_SVGS.FileIconComponent className="file-manager-body-left-section-item-icon" />
                    <span className="file-manager-body-left-section-item-text">
                      {item?.name.length > 16
                        ? item.name.slice(0, 16) + '...'
                        : item.name}
                    </span>
                  </div>
                );
              })}
        </div>
        <div className="file-manager-body-right-section">
          <div className="file-manager-body-right-section-header">
            <CustomHeader
              left={['other']}
              right={['search', 'filter', 'calendar', 'break', 'other']}
              customHeading={
                <div className="breadcrumb">
                  {breadCrumbs.map((crumb, index) => {
                    if (index < breadCrumbs.length - 1) {
                      return (
                        <div
                          key={index}
                          onClick={() => handleCrumbClick(index)}
                          className="breadcrumb-segment"
                        >
                          <span className="breadcrumb-segment-text">
                            {crumb.name}
                          </span>
                          <SHARED_SVGS.RightArrowBlack className="breadcrumb-segment-icon" />
                        </div>
                      );
                    } else {
                      return (
                        <span
                          key={index}
                          className="breadcrumb-segment-last primary-font-semibold"
                        >
                          {crumb.name}
                        </span>
                      );
                    }
                  })}
                </div>
              }
              extraJSXElements={[
                <AddNewDropdown
                  uploadFileClick={handleUploadFile}
                  uploadFolderClick={handleUploadFolder}
                  createFolderClick={onPopupOpen}
                />,
              ]}
            />
          </div>
          <div className="file-manager-body-right-section-content">
            {!isDataLoading && (
              <FileListView
                data={foldersContent}
                handleDelete={handleDelete}
                handleDownloadFile={handleDownloadFile}
                handleDragItem={handleDragItem}
                handleDragItemEnd={handleDragItemEnd}
                handleDragItemOver={handleDragItemOver}
                handleDropItem={handleDropItem}
                handleFolderClick={handleFolderClick}
                handleItemClick={handleItemClick}
                handleLoadMore={handleLoadMore}
                handleOpenAddTags={handleOpenAddTags}
                handleViewFile={handleViewFile}
                isLoadingMore={isLoadingMore}
                listRef={listRef}
                nextToken={nextToken}
                selectedIds={selectedIds}
              />
            )}
            {isDataLoading ? (
              <TableSkeleton columnCount={5} />
            ) : (
              isEmpty(foldersContent) && (
                <EmptyViewNew
                  imageUrl={SHARED_PNGS.NoFilesFolders}
                  text="No files or folders"
                />
              )
            )}
          </div>
          {dragActive && <DragAndDrop isUploading={isFileUploading} />}
        </div>
      </div>
      {dragActive ||
        (createFolderOpen && (
          <CreateFolderPopup
            onPopupClose={onPopupClose}
            onCreateFolder={handleCreateFolder}
            folderName={folderName}
            setFolderName={setFolderName}
            isCreatingFolder={isCreatingFolder}
          />
        ))}
      <ZoToast
        displayToast={toastObj?.displayToast}
        toastMessage={toastObj?.toastMessage}
        startAdornment={<SHARED_SVGS.VerificationSuccess />}
      />
    </div>
  );
};
