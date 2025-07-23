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
  } = useZoFileManager();

  return (
    <div className="seller-file-manager">
      <div className="seller-file-manager-body">
        {loading && (
          <div className="seller-file-manager-body-loading-overlay">
            <div className="spinner" />
          </div>
        )}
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
      </div>
      {nextToken && (
        <ZoButton
          className="load-more-btn primary-font-semibold"
          label="Load More"
          onClick={() => loadMoreFiles(nextToken)}
          size="small"
        />
      )}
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
