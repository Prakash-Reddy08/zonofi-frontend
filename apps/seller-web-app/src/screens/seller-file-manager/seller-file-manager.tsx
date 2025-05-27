import {
  ChonkyActions,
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
import { AddTagsDrawer } from '@zonofi/seller-components';
import { ZoToast } from '@zonofi/zo-components';
import { SHARED_SVGS } from '@zonofi/shared';

setChonkyDefaults({ iconComponent: ChonkyIconFA });

const storyName = 'AWS S3 Browser';

export const ZoFileManager: React.FC = () => {
  const {
    files,
    folderChain,
    handleFileAction,
    addTagsDrawerOpen,
    setAddTagsDrawerOpen,
    AddTagsAction,
    UploadFileAction,
    UploadFolderAction,
    CreateFolderAction,
    loading,
    selectedTags,
    setSelectedTags,
    handleAddTags,
    areTagsBeingAdded,
    toastObj,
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
          fileActions={[
            ChonkyActions.EnableGridView,
            ChonkyActions.EnableCompactView,
            ChonkyActions.EnableListView,
            UploadFileAction,
            UploadFolderAction,
            CreateFolderAction,
            AddTagsAction,
            ChonkyActions.SelectAllFiles,
            ChonkyActions.ClearSelection,
            ChonkyActions.DeleteFiles,
            ChonkyActions.DownloadFiles,
            ChonkyActions.MoveFiles,
            ChonkyActions.KeyboardClickFile,
          ]}
        >
          <FileNavbar />
          <div className="seller-file-manager-body-toolbar">
            <FileToolbar />
          </div>
          <FileList />
          <FileContextMenu />
        </FileBrowser>
      </div>
      <AddTagsDrawer
        open={addTagsDrawerOpen}
        onClose={() => {
          if (!areTagsBeingAdded) {
            setAddTagsDrawerOpen(false);
            setSelectedTags([]);
          }
        }}
        selectedTags={selectedTags}
        setSelectedTags={setSelectedTags}
        onSave={handleAddTags}
        isLoading={areTagsBeingAdded}
      />
      <ZoToast
        displayToast={toastObj.displayToast}
        toastMessage={toastObj.toastMessage}
        startAdornment={<SHARED_SVGS.VerificationSuccess />}
      />
    </div>
  );
};

(ZoFileManager as any).storyName = storyName;
