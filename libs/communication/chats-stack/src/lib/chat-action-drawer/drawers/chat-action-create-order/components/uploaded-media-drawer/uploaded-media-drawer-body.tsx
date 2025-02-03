import React from 'react';
import { UploadedMediaDrawerImage } from './uploaded-media-drawer-image';
import { ReferenceImage } from '../../hooks/interface';

interface UploadedMediaDrawerBodyProps {
  referenceImages: ReferenceImage[];
}

export const UploadedMediaDrawerBody: React.FC<
  UploadedMediaDrawerBodyProps
> = ({ referenceImages }) => {
  return (
    <div className="uploaded-media-drawer-body">
      {referenceImages.length > 0 ? (
        referenceImages.map((image, index) => (
          <UploadedMediaDrawerImage
            key={index}
            imageIndex={index}
            totalImages={referenceImages.length}
            referenceImage={image}
          />
        ))
      ) : (
        <div className="uploaded-media-drawer-body-empty">
          <span className="primary-font-regular">No Images/Files</span>
        </div>
      )}
    </div>
  );
};
