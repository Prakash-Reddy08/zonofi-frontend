import {
  FileBrowser,
  FileContextMenu,
  FileList,
  FileNavbar,
  FileToolbar,
  setChonkyDefaults,
} from 'chonky';
import { ChonkyIconFA } from 'chonky-icon-fontawesome';
import React from 'react';
import './seller-file-manager.scss';
import { useZoFileManager } from './hooks/use-zo-file-manager';
import {
  AddTagsDrawer,
  CreateFolderModal,
  DeleteFilesModal,
} from '@zonofi/seller-components';
import { ZoButton, ZoToast } from '@zonofi/zo-components';
import { SHARED_SVGS } from '@zonofi/shared';

setChonkyDefaults({ iconComponent: ChonkyIconFA });

const storyName = 'AWS S3 Browser';

export const ZoFileManager: React.FC = () => {
  const {
    files,
    folderChain,
    folderPath,
    fileActions,
    handleFileAction,
    addTagsDrawerOpen,
    setAddTagsDrawerOpen,
    documentType,
    subType,
    loading,
    selectedTags,
    setSelectedTags,
    deleteModalOpen,
    selectedFiles,
    createFolderModalOpen,
    createFolderName,
    setCreateFolderName,
    closeCreateFolderModal,
    handleCreateFolder,
    isCreatingFolder,
    handleCloseDeleteModal,
    handleZoFileDelete,
    handleAddTags,
    areTagsBeingAdded,
    toastObj,
    loadMoreFiles,
    nextToken,
    fileMangerCards,
  } = useZoFileManager();

  return (
    <div className="seller-file-manager">
      <div className="seller-file-manager-body">
        {loading && (
          <div className="seller-file-manager-body-loading-overlay">
            <div className="spinner" />
          </div>
        )}
        <div className="seller-file-manager-body-container">
          <div className="seller-file-manager-body-container-left">
            <FileBrowser
              instanceId={storyName}
              files={files}
              folderChain={folderChain}
              onFileAction={handleFileAction}
              disableDefaultFileActions={true}
              fileActions={fileActions}
              disableDragAndDrop={folderPath.documentType === 'drive'}
            >
              <FileNavbar />
              <div className="seller-file-manager-body-toolbar">
                <FileToolbar />
              </div>
              <FileList />
              <FileContextMenu />
            </FileBrowser>
            {nextToken && (
              <ZoButton
                className="load-more-btn primary-font-semibold"
                label="Load More"
                onClick={() => loadMoreFiles(nextToken)}
                size="small"
              />
            )}
          </div>

          <AddTagsDrawer
            open={addTagsDrawerOpen}
            onClose={() => {
              setAddTagsDrawerOpen(false);
              setSelectedTags([]);
            }}
            selectedTags={selectedTags}
            setSelectedTags={setSelectedTags}
            onSave={handleAddTags}
            isLoading={areTagsBeingAdded}
            documentType={documentType}
            subType={subType}
          />
          {/* <div className="file-manager-cards">
            {fileMangerCards?.map((each, index) => (
              <div key={each?.title} className="file-manager-cards-each">
                <div className="file-manager-cards-each-header">
                  <div className="file-manager-cards-each-header-left">
                    <img
                      src={each?.icon}
                      alt={each?.title}
                      className="file-manager-cards-each-header-left-image"
                    />
                    <span className="file-manager-cards-each-header-left-title primary-font-semibold">
                      {each?.title}
                    </span>
                  </div>
                  <span className="file-manager-cards-each-header-right primary-font-regular">
                    {each?.total} Items
                  </span>
                </div>
                <div className="file-manager-cards-each-body">
                  {each?.list?.map((item) => (
                    <div
                      className="file-manager-cards-each-body-item"
                      key={item?.title}
                      onClick={item?.onClick}
                    >
                      <img
                        src={item?.icon}
                        alt={item?.title}
                        className="file-manager-cards-each-body-item-image"
                        height={each?.title === 'PDF Templates' ? 20 : 13}
                      />
                      <span className="file-manager-cards-each-body-item-title primary-font-regular">
                        {item?.title}{' '}
                      </span>
                    </div>
                  ))}
                </div>
                <span
                  className="file-manager-cards-each-more primary-font-semibold"
                  onClick={() => {
                    each.moreText?.onClick();
                  }}
                >
                  {each?.moreText?.text}
                </span>
              </div>
            ))}
          </div> */}
        </div>
      </div>
      <ZoToast
        displayToast={toastObj.displayToast}
        toastMessage={toastObj.toastMessage}
        startAdornment={<SHARED_SVGS.VerificationSuccess />}
      />

      <DeleteFilesModal
        noOfFiles={selectedFiles?.length}
        onClose={() => {
          handleCloseDeleteModal();
        }}
        onDelete={() => {
          handleZoFileDelete();
        }}
        open={deleteModalOpen}
      />
      <CreateFolderModal
        folderName={createFolderName}
        isCreatingFolder={isCreatingFolder}
        onCreateFolder={handleCreateFolder}
        open={createFolderModalOpen}
        onPopupClose={closeCreateFolderModal}
        setFolderName={setCreateFolderName}
      />
    </div>
  );
};

(ZoFileManager as any).storyName = storyName;
