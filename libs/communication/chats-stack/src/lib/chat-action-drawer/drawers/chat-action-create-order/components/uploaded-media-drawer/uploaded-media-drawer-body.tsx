import React from 'react';
import { FileDetails } from '../../hooks/use-chat-action-create-order';
import { UploadedMediaDrawerImage } from './uploaded-media-drawer-image';

interface UploadedDetails {
  uploadedBy: string;
  uploadedDate: string;
}
export interface ReferenceImage {
  fileDetails: FileDetails;
  uploadedDetails?: UploadedDetails;
  file: File;
}

interface UploadedMediaDrawerBodyProps {
  referenceImages: ReferenceImage[];
}

export const UploadedMediaDrawerBody: React.FC<UploadedMediaDrawerBodyProps> = ({
  referenceImages,
}) => {
  const dummyImages = [
    'https://www.pexels.com/photo/green-and-blue-peacock-feather-674010/',
    'https://via.placeholder.com/150',
    'https://via.placeholder.com/150',
    'https://via.placeholder.com/150',
  ]
  return (
    <div className="uploaded-media-drawer-body">
      {referenceImages.map((image, index) => (
        <UploadedMediaDrawerImage
          key={index}
          imageIndex={index}
          totalImages={dummyImages.length}
          referenceImage={image}
        />
      ))}
    </div>
  );
}