import React from 'react';

export const FileListViewHeader: React.FC = () => {
  return (
    <div className="file-list-view-header">
      <div className="file-list-view-header-item file-large-item">
        <span className="file-list-view-header-item-text">Name</span>
      </div>
      <div className="file-list-view-header-item file-normal-item">
        <span className="file-list-view-header-item-text">Tags</span>
      </div>
      <div className="file-list-view-header-item file-normal-item">
        <span className="file-list-view-header-item-text">File Type</span>
      </div>
      <div className="file-list-view-header-item file-normal-item">
        <span className="file-list-view-header-item-text">Modified On</span>
      </div>
      <div className="file-list-view-header-item file-small-item">
        <span className="file-list-view-header-item-text">Actions</span>
      </div>
    </div>
  );
};
