import React from 'react';
import { SHARED_SVGS } from '../../../shared/src';
import { GetString } from '../../../ui-components/src';

export const ImageUpload: React.FC = () => {
  return (
    <div className="campaign-img-upload">
      <img
        alt="icon"
        src={SHARED_SVGS.UploadIconBlue}
        width={'16px'}
        height={'16px'}
      />
      <GetString
        text="Upload Image"
        fontColor="#32A7E8"
        fontStyle="semibold"
        showTextUnderLine
      />
    </div>
  );
};
