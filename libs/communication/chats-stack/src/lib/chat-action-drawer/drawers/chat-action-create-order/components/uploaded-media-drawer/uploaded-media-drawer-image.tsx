import React from 'react';
import { ReferenceImage } from '../../hooks/interface';

interface UploadedMediaDrawerImageProps {
  imageIndex: number;
  totalImages: number;
  referenceImage: ReferenceImage;
}

export const UploadedMediaDrawerImage: React.FC<
  UploadedMediaDrawerImageProps
> = ({ imageIndex, totalImages, referenceImage }) => {
  return (
    <div className="uploaded-media-drawer-body-image">
      <div className="uploaded-media-drawer-body-image-header primary-font-regular">
        <span>
          {`${referenceImage.fileDetails.name} (${imageIndex} of ${totalImages})`}
        </span>
        <span className="primary-font-regular">
          Uploaded on 15 Dec 2024 by Rohith
        </span>
      </div>
      <div className="uploaded-media-drawer-body-image-separator"></div>
      <div className="uploaded-media-drawer-body-image-display">
        <img
          src={URL.createObjectURL(referenceImage.file)}
          alt="uploaded media"
          className="display-image"
        />
      </div>
    </div>
  );
};
