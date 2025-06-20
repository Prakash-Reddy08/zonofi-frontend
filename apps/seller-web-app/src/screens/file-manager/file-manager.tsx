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
  AddTagsDrawer,
  AddNewDropdown,
} from '@zonofi/seller-components';
import { useZoFileManager } from './hooks/use-file-manager';

export const FileManager: React.FC = () => {
  const {
    addTagsApiLoading,
    addTagsDrawerOpen,
    baseFoldersContent,
    baseFolderPath,
    breadCrumbs,
    createFolderOpen,
    dragActive,
    folderName,
    folderPath,
    foldersContent,
    handleAddTags,
    handleCloseAddTags,
    handleCreateFolder,
    handleCrumbClick,
    handleDelete,
    handleDownloadFile,
    handleFolderClick,
    handleItemClick,
    handleOpenAddTags,
    handleUploadFile,
    handleUploadFolder,
    handleViewFile,
    isBaseLoading,
    isCreatingFolder,
    isDataLoading,
    isFileUploading,
    listRef,
    onDragLeave,
    onDragOver,
    onDropFiles,
    onPopupClose,
    onPopupOpen,
    selectedIds,
    selectedTags,
    setBaseFolderPath,
    setBreadCrumbs,
    setFolderName,
    setFolderPath,
    setSelectedTags,
    toastObj,
  } = useZoFileManager();

  /** DO NOT DELETE */

  // const getData = () => {
  //   const data = foldersContent?.map((item) => {
  //     const cleanId = item?.id.replace(/^\/+|\/+$/g, '');
  //     const folderId = item?.isDir ? `${cleanId}/` : cleanId;
  //     return {
  //       name: item?.isDir ? (
  //         <div
  //           className="folder-name"
  //           onClick={() => {
  //             setFolderPrefix(folderId);
  //             handleFolderClick(item?.name, folderId);
  //           }}
  //         >
  //           <SHARED_SVGS.FileIconComponent className="folder-name-icon" />
  //           <span className="folder-name-text">{item?.name}</span>
  //         </div>
  //       ) : (
  //         <div className="file-name">
  //           <SHARED_SVGS.ImageIconColor className="file-name-icon" />
  //           <span className="file-name-text">{item?.name}</span>
  //         </div>
  //       ),
  //       tags: (
  //         <ZoButton
  //           onClick={() => {}}
  //           startIcon={<img src={SHARED_SVGS.Plus} alt="" />}
  //           label={'Add'}
  //           className="add-btn"
  //         />
  //       ),
  //       fileType: item?.isDir ? (
  //         <span className="file-type">Folder</span>
  //       ) : (
  //         <span className="file-type">File</span>
  //       ),
  //       modifiedOn: '10/07/2025',
  //     };
  //   });

  //   return data;
  // };

  return (
    <div
      className="file-manager primary-font-regular"
      onDragOver={onDragOver}
      onDrop={onDropFiles}
      onDragLeave={onDragLeave}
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
                // <ZoButton
                //   startIcon={
                //     <img
                //       src={SHARED_SVGS.UploadBlueIcon}
                //       alt=""
                //       width={20}
                //       height={20}
                //     />
                //   }
                //   label="Upload File"
                //   onClick={handleUploadFile}
                //   size="small"
                //   className="header-btn"
                // />,
                // <ZoButton
                //   startIcon={
                //     <img
                //       src={SHARED_SVGS.UploadBlueIcon}
                //       alt=""
                //       width={20}
                //       height={20}
                //     />
                //   }
                //   label="Upload Folder"
                //   onClick={handleUploadFolder}
                //   size="small"
                //   className="header-btn"
                // />,
                // <ZoButton
                //   startIcon={
                //     <CustomSvg
                //       svg={SHARED_SVGS.FolderBlackComponent}
                //       colors={{
                //         fill: '#32A7E8',
                //       }}
                //     />
                //   }
                //   label="Create Folder"
                //   onClick={onPopupOpen}
                //   size="small"
                //   className="header-btn"
                // />,
              ]}
            />
          </div>
          <div className="file-manager-body-right-section-content">
            {/* <AllInclusiveTable columns={columns} data={getData() || []} /> */}
            {!isDataLoading && (
              <FileListView
                data={foldersContent}
                folderPath={folderPath}
                handleDelete={handleDelete}
                handleDownloadFile={handleDownloadFile}
                handleFolderClick={handleFolderClick}
                handleItemClick={handleItemClick}
                handleOpenAddTags={handleOpenAddTags}
                handleViewFile={handleViewFile}
                listRef={listRef}
                selectedIds={selectedIds}
                setFolderPrefix={() => {}}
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
      {/* <AddTagsDrawer
        open={addTagsDrawerOpen}
        selectedTags={selectedTags}
        onClose={handleCloseAddTags}
        setSelectedTags={setSelectedTags}
        onSave={handleAddTags}
        isLoading={addTagsApiLoading}
      /> */}
    </div>
  );
};
