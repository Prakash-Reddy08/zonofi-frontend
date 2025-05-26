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

setChonkyDefaults({ iconComponent: ChonkyIconFA });

const storyName = 'AWS S3 Browser';

export const ZoFileManager: React.FC = () => {
  const {
    files,
    folderChain,
    handleFileAction,
    AddTagsAction,
    UploadFileAction,
    UploadFolderAction,
    CreateFolderAction,
    loading,
  } = useZoFileManager();

  return (
    <div className="seller-file-manager">
      <div className="seller-file-manager-body">
        <FileBrowser
          instanceId={storyName}
          files={files}
          folderChain={folderChain}
          onFileAction={handleFileAction}
          fileActions={[
            ChonkyActions.SelectAllFiles,
            ChonkyActions.ClearSelection,
            ChonkyActions.DeleteFiles,
            ChonkyActions.DownloadFiles,
            ChonkyActions.EnableCompactView,
            ChonkyActions.MoveFiles,
            ChonkyActions.KeyboardClickFile,
            AddTagsAction,
            UploadFileAction,
            ChonkyActions.EnableListView,
            UploadFolderAction,
            CreateFolderAction,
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
    </div>
  );
};

(ZoFileManager as any).storyName = storyName;
