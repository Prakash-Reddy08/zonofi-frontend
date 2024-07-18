import React from 'react';
import { ThemeContext, colors } from '@zonofi/shared';
import MuiAvatar from '@mui/material/Avatar';
import { hash } from '@zonofi/common';

interface IAvatar {
  title?: string;
  size?: number | string;
  icon?: React.JSX.Element;
}

export const Avatar: React.FC<IAvatar> = ({ title, size = 32, icon }) => {
  const { theme } = React.useContext(ThemeContext);
  const backGrounds = [
    colors.lightGoldenrodYellow.color,
    colors.paleLavenderPink.color,
    colors.alabaster.color,
    colors.roseQuartz.color,
    colors.powderBlue.color,
    colors.paleGreen.color,
    colors.periwinkle.color,
    colors.lightCyan.color,
    colors.lightSteelBlue.color,
    colors.antiqueWhite.color,
    colors.lightGoldenrodYellow.color,
  ];

  const bgColor = backGrounds[hash(title, backGrounds.length)];
  return (
    <MuiAvatar
      sx={{ bgcolor: bgColor, width: size, height: size }}
      style={{ pointerEvents: 'none' }}
    >
      <div
        style={{
          ...theme.fontConfig.semiBold,
          color: colors.raisinBlack.secondary,
          fontSize: 12,
        }}
      >
        {title ? title.slice(0, 2).toLocaleUpperCase() : icon}
      </div>
    </MuiAvatar>
  );
};
