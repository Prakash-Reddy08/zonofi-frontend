import React, { useContext } from 'react';
import './zoey-action-button.scss';
import { ThemeContext } from '@zonofi/shared';
import { Button } from '@mui/material';

interface ZoeyActionButtonProps {
  btnText: string;
  btnIcon?: any;
  onClick?: () => any;
}

export const ZoeyActionButton: React.FC<ZoeyActionButtonProps> = ({
  btnIcon,
  btnText,
  onClick,
}) => {
  const theme = useContext(ThemeContext).theme;
  return (
    <Button
      variant="outlined"
      className="zoey-action-btn-container"
      onClick={onClick}
    >
      {/* <div className="zoey-action-btn-container"> */}
      <div
        className="zoey-action-btn-icon"
        style={{ display: btnIcon ? 'flex' : 'none' }}
      >
        {btnIcon}
      </div>
      <span
        className="zoey-action-btn-text comms-font-size-regular"
        style={theme.fontConfig.regular}
      >
        {btnText}
      </span>
      {/* </div> */}
    </Button>
  );
};
