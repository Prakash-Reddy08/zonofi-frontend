import { CustomSvg, SHARED_PNGS, SHARED_SVGS } from '@zonofi/shared';
import React from 'react';
import './create-order-image-upload-header.scss';
import { FileDetails } from '../../hooks/interface';
import { ZoButton } from '@zonofi/zo-components';

interface CreateOrderImageUploadHeaderProps {
  onImageUploadSearch: () => void;
  onCloseImageUpload: () => void;
  onUploadSelectedFile: () => void;
  onCancelUpload: () => void;
  fileDetails: FileDetails;
  isFileError: boolean;
  isUploadingFile: boolean;
}

export const CreateOrderImageUploadHeader: React.FC<
  CreateOrderImageUploadHeaderProps
> = ({
  onImageUploadSearch,
  onUploadSelectedFile,
  onCancelUpload,
  onCloseImageUpload,
  fileDetails,
  isFileError,
  isUploadingFile,
}) => {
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
              Upload only PNG, JPEG, PDF file of max 5MB size&nbsp;{' '}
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
                : 'Supported formates JPEG, PNG, PDF. File size up to 5MB'}
            </span>
          </div>
        )}

        {fileDetails && fileDetails?.name.length > 0 && (
          <div className="create-order-image-upload-header-left-btns">
            <ZoButton
              onClick={() => onUploadSelectedFile()}
              label="Upload"
              size="small"
              isLoading={isUploadingFile}
              style={{
                width: '70px',
              }}
            />
            <ZoButton
              onClick={onCancelUpload}
              label="Cancel"
              size="small"
              variant="primaryDanger"
              style={{
                width: '70px',
              }}
            />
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
