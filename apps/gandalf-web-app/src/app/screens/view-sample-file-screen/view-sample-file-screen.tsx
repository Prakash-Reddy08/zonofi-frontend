import { SVGS } from '@zonofi/gandalf-components';
import React from 'react';
import './view-sample-file-screen.scss';

interface ViewSampleFileScreenProps {
  fileContent: string;
  onBackClick: () => void;
}

export const ViewSampleFileScreen: React.FC<ViewSampleFileScreenProps> = ({
  fileContent,
  onBackClick,
}) => {
  return (
    <div className="view-sample-file-screen">
      <div className="view-sample-file-screen-header">
        <img
          src={SVGS.BackIcon}
          alt=""
          className="view-sample-file-screen-header-icon"
          onClick={onBackClick}
        />
        <span className="view-sample-file-screen-header-text primary-font-regular">
          Sample Document
        </span>
      </div>
      <div className="view-sample-file-screen-body">
        <div className="view-sample-file-screen-body-content">
          {fileContent}
        </div>
      </div>
    </div>
  );
};
