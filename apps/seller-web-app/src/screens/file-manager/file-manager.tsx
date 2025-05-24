import React from 'react';
import './file-manager.scss';
import {
  CustomSvg,
  EmptyViewNew,
  SHARED_PNGS,
  SHARED_SVGS,
  TableSkeleton,
} from '@zonofi/shared';
import { ZoButton, ZoToast } from '@zonofi/zo-components';
import { Skeleton } from '@mui/material';
import { isEmpty } from 'lodash';
import { CustomHeader } from '@zonofi/seller-design-system';
import {
  CreateFolderPopup,
  DragAndDrop,
  FileListView,
} from '@zonofi/seller-components';
import { useZoFileManager } from './hooks/use-file-manager';

export const FileManager: React.FC = () => {
  const {
    baseFolderPrefix,
    baseFoldersContent,
    breadCrumbs,
    createFolderOpen,
    dragActive,
    folderName,
    foldersContent,
    handleCreateFolder,
    handleCrumbClick,
    handleFolderClick,
    handleItemClick,
    handleUploadFile,
    handleUploadFolder,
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
    setBaseFolderPrefix,
    setBreadCrumbs,
    setFolderName,
    setFolderPrefix,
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
                { id: 'drive/', name: 'Home', isDir: true },
                ...(baseFoldersContent || []),
              ].map((item) => {
                const cleanId = item?.id.replace(/^\/+|\/+$/g, '');
                const folderId = item?.isDir ? `${cleanId}/` : cleanId;
                return (
                  item?.isDir && (
                    <div
                      className={`file-manager-body-left-section-item ${
                        folderId === baseFolderPrefix ? 'selected-item' : ''
                      }`}
                      onClick={() => {
                        setBaseFolderPrefix(folderId);
                        setFolderPrefix(folderId);
                        console.log('breadCrumbs: click ', breadCrumbs);
                        setBreadCrumbs([{ name: item?.name, path: folderId }]);
                        handleFolderClick(item?.name, folderId);
                      }}
                    >
                      <SHARED_SVGS.FileIconComponent className="file-manager-body-left-section-item-icon" />
                      <span className="file-manager-body-left-section-item-text">
                        {item?.name.length > 16
                          ? item.name.slice(0, 16) + '...'
                          : item.name}
                      </span>
                    </div>
                  )
                );
              })}
        </div>
        <div className="file-manager-body-right-section">
          <div className="file-manager-body-right-section-header">
            <CustomHeader
              left={['other']}
              right={[
                'search',
                'filter',
                'calendar',
                'break',
                'other',
                'break',
                'pagination',
              ]}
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
                // <AddNewDropdown
                //   uploadFileClick={handleUploadFile}
                //   uploadFolderClick={handleUploadFolder}
                //   createFolderClick={onPopupOpen}
                // />,
                <ZoButton
                  startIcon={
                    <img
                      src={SHARED_SVGS.UploadBlueIcon}
                      alt=""
                      width={20}
                      height={20}
                    />
                  }
                  label="Upload File"
                  onClick={handleUploadFile}
                  size="small"
                  className="header-btn"
                />,
                <ZoButton
                  startIcon={
                    <img
                      src={SHARED_SVGS.UploadBlueIcon}
                      alt=""
                      width={20}
                      height={20}
                    />
                  }
                  label="Upload Folder"
                  onClick={handleUploadFolder}
                  size="small"
                  className="header-btn"
                />,
                <ZoButton
                  startIcon={
                    <CustomSvg
                      svg={SHARED_SVGS.FolderBlackComponent}
                      colors={{
                        fill: '#32A7E8',
                      }}
                    />
                  }
                  label="Create Folder"
                  onClick={onPopupOpen}
                  size="small"
                  className="header-btn"
                />,
              ]}
            />
          </div>
          <div className="file-manager-body-right-section-content">
            {/* <AllInclusiveTable columns={columns} data={getData() || []} /> */}
            {!isDataLoading && (
              <FileListView
                data={foldersContent}
                setFolderPrefix={setFolderPrefix}
                handleFolderClick={handleFolderClick}
                selectedIds={selectedIds}
                handleItemClick={handleItemClick}
                listRef={listRef}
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
