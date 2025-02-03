import { SHARED_SVGS } from '@zonofi/shared';
import React from 'react';
import './uploaded-media-drawer-toggle.scss';

interface UploadedMediaDrawerToggleProps {
  onClick: () => void;
  isOpen: boolean;
  className?: string;
}

export const UploadedMediaDrawerToggle: React.FC<
  UploadedMediaDrawerToggleProps
> = ({ onClick, isOpen, className }) => {
  return (
    <div
      className={`${className && className} drawer-toggle`}
      onClick={onClick}
    >
      <img
        src={!isOpen ? SHARED_SVGS.ToggleOpen : SHARED_SVGS.ToggleClose}
        alt=""
      />
    </div>
  );
};
