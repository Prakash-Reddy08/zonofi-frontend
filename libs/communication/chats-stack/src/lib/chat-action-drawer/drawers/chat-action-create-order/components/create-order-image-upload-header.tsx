import { CustomSvg, SHARED_PNGS, SHARED_SVGS } from '@zonofi/shared';
import React from 'react';
import './create-order-image-upload-header.scss';

interface CreateOrderImageUploadHeaderProps {
  onImageUploadSearch: () => void,
  onCloseImageUpload: () => void,
}

export const CreateOrderImageUploadHeader: React.FC<CreateOrderImageUploadHeaderProps> = ({
  onImageUploadSearch,
  onCloseImageUpload,
}) => {
  return (
    <div className='create-order-image'>
      <div className='create-order-image-left'>
        <img src={SHARED_PNGS.ImageUpload} alt="" onClick={onImageUploadSearch} />
        <div className='create-order-image-left-text'>
          <span className='create-order-image-left-text-heading primary-font-semibold'>
            Choose a file or image
          </span>
          <span className='create-order-image-left-text-subheading primary-font-regular'>
            Supported formates JPEG, PNG, PDF, Xls, CSV. File size up to 5MB
          </span>
        </div>
      </div>
      <div className='create-order-image-right'>
        <span className='create-order-image-right-shortcut primary-font-regular'><b>Esc</b> to close</span>
        <CustomSvg
          svg={SHARED_SVGS.CloseCross}
          colors={{
            fill: '#454545'
          }}
          className='create-order-image-right-close'
          onClick={onCloseImageUpload}
        />
      </div>
    </div>
  );
}