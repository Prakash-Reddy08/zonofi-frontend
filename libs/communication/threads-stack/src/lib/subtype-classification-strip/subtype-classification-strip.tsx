import React from 'react';
import './subtype-classification-strip.scss';
import { SHARED_SVGS } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';

interface SubtypeClassificationStripProps {
  onClick: () => void;
  onClose: () => void;
}

export const SubtypeClassificationStrip: React.FC<
  SubtypeClassificationStripProps
> = ({ onClick, onClose }) => {
  return (
    <div className="subtype-classification-strip">
      <div className="subtype-classification-strip-left">
        <img
          src={SHARED_SVGS.InfoIconBlack}
          alt=""
          className="subtype-classification-strip-left-icon"
        />
        <span className="subtype-classification-strip-left-text primary-font-regular">
          Please specify the classification for this WAHA group.
        </span>
      </div>
      <div className="subtype-classification-strip-right">
        <ZoButton
          className="subtype-classification-strip-right-button primary-font-semibold"
          onClick={onClick}
          label={'Set Classification'}
        />
        <div className="subtype-classification-strip-right-separator" />
        <img
          src={SHARED_SVGS.CloseIconNew}
          alt=""
          className="subtype-classification-strip-right-close-icon"
          onClick={onClose}
        />
      </div>
    </div>
  );
};
