import { CustomSvg, SHARED_SVGS } from '@zonofi/shared';
import React from 'react';
import './media-file.scss';
interface MediaFileProps {
  isChecked: boolean;
  onClickCheckbox: () => void;
  fileType: 'file' | 'image';
  fileName: string;
  file: string;
}
export const MediaFile: React.FC<MediaFileProps> = ({
  isChecked,
  onClickCheckbox,
  file,
  fileName,
  fileType,
}) => {
  return (
    <div className="media-file-wrapper">
      <div className="media-file-checkbox">
        <CustomSvg
          svg={
            isChecked
              ? SHARED_SVGS.CheckedComponent
              : SHARED_SVGS.DefaultCheckComponent
          }
          colors={{}}
          height={15}
          width={15}
        />
      </div>
      <div className="media-file-details">
        <img
          className="media-file-details-image"
          src={fileType === 'file' ? SHARED_SVGS.DocumentColor : file}
          alt=""
          height={'36px'}
          width={'36px'}
        />
        <div className="media-file-details-names primary-font-regular">
          <div className="media-file-details-names-filename">{fileName}</div>
        </div>
      </div>
    </div>
  );
};
