import React, { useContext } from 'react';
import './zoey-action-button.scss';
import { ThemeContext } from '@zonofi/shared';

interface ZoeyActionButtonProps {
  btnText: string;
  btnIcon?: any;
}

export const ZoeyActionButton: React.FC<ZoeyActionButtonProps> = ({
  btnIcon,
  btnText,
}) => {
  const theme = useContext(ThemeContext).theme;
  return (
    <div className="zoey-action-btn-container">
      <div className="zoey-action-btn-icon">{btnIcon}</div>
      <span
        className="zoey-action-btn-text comms-font-size-regular"
        style={theme.fontConfig.regular}
      >
        {btnText}
      </span>
    </div>
  );
};
