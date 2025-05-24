import { SHARED_LOTTIES } from '@zonofi/shared';
import React from 'react';
import { Player } from '@lottiefiles/react-lottie-player';
import './drag-and-drop.scss';

interface DragAndDropProps {
  isUploading: boolean;
}

export const DragAndDrop: React.FC<DragAndDropProps> = ({ isUploading }) => {
  return (
    <div className="drag-and-drop">
      <div className="drag-and-drop-body">
        <div className="drag-and-drop-body-animation">
          <Player
            src={
              isUploading
                ? SHARED_LOTTIES.FileUploadingLottie
                : SHARED_LOTTIES.UploadFileLottie
            }
            loop
            autoplay
          />
        </div>
        <span className="drag-and-drop-body-heading primary-font-semibold">
          Upload File
        </span>
        <span className="drag-and-drop-body-text primary-font-regular">
          Drop your file here to upload
        </span>
      </div>
    </div>
  );
};
