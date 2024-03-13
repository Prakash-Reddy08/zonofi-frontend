import React from 'react';
import { ThemeContext, colors, hash } from '@zonofi/shared';
import { Avatar as MuiAvatar } from '@mui/material';

interface IAvatar {
  title: string;
  size?: number | string;
}

export const Avatar: React.FC<IAvatar> = ({ title, size = 32 }) => {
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
    <MuiAvatar sx={{ bgcolor: bgColor, width: size, height: size }}>
      <div
        style={{
          ...theme.fontConfig.semiBold,
          color: colors.raisinBlack.secondary,
          fontSize: 12,
        }}
      >
        {title.slice(0, 2).toLocaleUpperCase()}
      </div>
    </MuiAvatar>
  );
};
