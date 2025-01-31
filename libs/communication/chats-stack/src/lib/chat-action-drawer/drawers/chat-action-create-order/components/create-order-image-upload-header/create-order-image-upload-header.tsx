import { CustomSvg, SHARED_PNGS, SHARED_SVGS } from '@zonofi/shared';
import React from 'react';
import './create-order-image-upload-header.scss';
import { FileDetails } from '../../hooks/interface';

interface CreateOrderImageUploadHeaderProps {
  onImageUploadSearch: () => void;
  onCloseImageUpload: () => void;
  fileDetails: FileDetails;
  isFileError: boolean;
}

export const CreateOrderImageUploadHeader: React.FC<
  CreateOrderImageUploadHeaderProps
> = ({ onImageUploadSearch, onCloseImageUpload, fileDetails, isFileError }) => {
  return (
    <div className="create-order-image-upload-header">
      <div className="create-order-image-upload-header-left">
        <img
          src={isFileError ? SHARED_PNGS.InvalidFile : SHARED_PNGS.ImageUpload}
          alt=""
          onClick={!isFileError ? onImageUploadSearch : () => {}}
        />
        {isFileError ? (
          <div className="create-order-image-upload-header-left-text">
            <span className="create-order-image-upload-header-left-text-heading-error primary-font-semibold">
              Invalid file format or file size Exceeded
            </span>
            <span className="create-order-image-upload-header-left-text-subheading primary-font-regular">
              Upload only PNG, JPEG, PDF or CSV file of max 5MB size&nbsp;{' '}
              <span
                onClick={onImageUploadSearch}
                className="create-order-image-upload-header-left-text-subheading-link primary-font-semibold"
              >
                Re-upload
              </span>
            </span>
          </div>
        ) : (
          <div className="create-order-image-upload-header-left-text">
            <span
              className="create-order-image-upload-header-left-text-heading primary-font-semibold"
              onClick={!isFileError ? onImageUploadSearch : () => {}}
            >
              {fileDetails && fileDetails?.name.length > 0
                ? fileDetails?.name
                : 'Choose a file or image'}
            </span>
            <span className="create-order-image-upload-header-left-text-subheading primary-font-regular">
              {fileDetails && fileDetails?.name.length > 0
                ? `${fileDetails?.size} • ${fileDetails?.type}`
                : 'Supported formates JPEG, PNG, PDF, Xls, CSV. File size up to 5MB'}
            </span>
          </div>
        )}
      </div>
      <div className="create-order-image-upload-header-right">
        <span className="create-order-image-upload-header-right-shortcut primary-font-regular">
          <b>Esc</b> to close
        </span>
        <CustomSvg
          svg={SHARED_SVGS.CloseCross}
          colors={{
            fill: '#454545',
          }}
          className="create-order-image-upload-header-right-close"
          onClick={onCloseImageUpload}
        />
      </div>
    </div>
  );
};
