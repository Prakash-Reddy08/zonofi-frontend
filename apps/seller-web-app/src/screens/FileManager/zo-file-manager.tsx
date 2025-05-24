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
import './zo-file-manager.scss';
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
    <div
      style={{
        height: '100vh',
        width: '100vw',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div style={{ flex: '1 1 auto', minHeight: 0 }}>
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
          <div style={{ overflowX: 'auto', width: '100%' }}>
            <FileToolbar />
          </div>
          <FileList />
          <FileContextMenu />
        </FileBrowser>
        {loading && (
          <div className="fb-loader-overlay">
            <div className="fb-spinner" />
            <p>Loading…</p>
          </div>
        )}
        <div
          style={{
            padding: '1rem',
            backgroundColor: '#f7f7f7',
            maxHeight: '200px',
            overflowY: 'auto',
          }}
        >
          <h3 style={{ margin: '0 0 8px 0' }}>File Tags</h3>
          <ul style={{ margin: 0, paddingLeft: '20px' }}></ul>
        </div>
      </div>
    </div>
  );
  return (
    <div
      style={{
        height: '100vh',
        width: '100vw',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div style={{ flex: '1 1 auto', minHeight: 0 }}>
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
          <div style={{ overflowX: 'auto', width: '100%' }}>
            <FileToolbar />
          </div>
          <FileList />
          <FileContextMenu />
        </FileBrowser>
        {loading && (
          <div className="fb-loader-overlay">
            <div className="fb-spinner" />
            <p>Loading…</p>
          </div>
        )}
        <div
          style={{
            padding: '1rem',
            backgroundColor: '#f7f7f7',
            maxHeight: '200px',
            overflowY: 'auto',
          }}
        >
          <h3 style={{ margin: '0 0 8px 0' }}>File Tags</h3>
          <ul style={{ margin: 0, paddingLeft: '20px' }}></ul>
        </div>
      </div>
    </div>
  );
};

(ZoFileManager as any).storyName = storyName;
