import { SHARED_SVGS } from '@zonofi/shared';
import React from 'react';
import './uploaded-media-drawer-toggle.scss';

interface UploadedMediaDrawerToggleProps {
  onClick: () => void;
  isOpen: boolean;
}

export const UploadedMediaDrawerToggle: React.FC<
  UploadedMediaDrawerToggleProps
> = ({ onClick, isOpen }) => {
  return (
    <div className={'uploaded-media-drawer-toggle'} onClick={onClick}>
      <img
        src={!isOpen ? SHARED_SVGS.ToggleOpen : SHARED_SVGS.ToggleClose}
        alt=""
      />
    </div>
  );
};
