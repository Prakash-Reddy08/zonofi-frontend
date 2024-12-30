import React from 'react';
import { LoadingSpinner, SVGS } from '@zonofi/zono-money-design-system';
import './catalog-image-search-upload.scss';

interface CatalogImageSearchUploadProps {
  uploadedFile: File;
  uploadedImage: any;
  onOpenUpload: () => any;
  isParsing: boolean;
}

export const CatalogImageSearchUpload: React.FC<
  CatalogImageSearchUploadProps
> = ({ uploadedFile, uploadedImage, onOpenUpload, isParsing }) => {
  return uploadedFile && uploadedImage ? (
    <>
      <div className="catalog-image-search-body-preview-container">
        <img
          src={uploadedImage}
          className="catalog-image-search-body-preview"
        />
      </div>
      {isParsing && (
        <div className="catalog-image-search-body-preview-loader">
          <LoadingSpinner size={'small'} />
          <span>Fetching products for you...</span>
        </div>
      )}
    </>
  ) : (
    <>
      <img src={SVGS.ImageUploadCharacter} />
      <span className="font-primary-semibold">Search with your photos</span>
      <span>Find similar products</span>
      <div className="catalog-image-search-body-upload-btn">
        <span className=" font-primary-semibold" onClick={onOpenUpload}>
          Upload Photo
        </span>
      </div>
    </>
  );
};
