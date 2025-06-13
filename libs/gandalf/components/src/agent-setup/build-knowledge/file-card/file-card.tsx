import React from 'react';
import { SVGS } from '../../../assets';
import './file-card.scss';

interface FileCardProps {
  fileName: string;
  fileSize: string;
}

export const FileCard: React.FC<FileCardProps> = ({ fileName, fileSize }) => {
  return (
    <div className="file-card">
      <img src={SVGS.Document} alt="" className="file-card-icon" />
      <div className="file-card-data">
        <span className="file-card-data-heading primary-font-bold">
          {fileName}
        </span>
        <span className="file-card-data-subheading primary-font-regular">
          {fileSize}
        </span>
      </div>
      <div className="file-card-more">
        <img src={SVGS.MoreIcon} alt="" />
      </div>
    </div>
  );
};
