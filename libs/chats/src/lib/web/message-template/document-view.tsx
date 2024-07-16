import React from 'react';
import { ChatSVGS, FileParams } from '../../common';

export const DocumentView: React.FC<FileParams> = ({ link, fileName }) => {
  return (
    <div className="chat-flexRowAlCenterJcSpaceBetn document-view">
      <div className="chat-flexRowAlCenter">
        <img src={ChatSVGS.PdfIcon} alt="pdf-icon" />
      </div>
    </div>
  );
};
