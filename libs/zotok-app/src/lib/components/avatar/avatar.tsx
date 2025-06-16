import React from 'react';
import { Avatar as MUIAvatar } from '@mui/material';
import { SxProps } from '@mui/system';
import { hash } from '@zonofi/common/functions/hash';
import { getNameInitials } from '@zonofi/common/functions/get-name-initials';

export interface AvatarProps {
  profileUrl?: string;
  id?: string;
  title?: string;
  style?: SxProps;
  size?: number;
  icon?: React.ReactNode;
  iconColor?: string;
}

const avatarRandomColors = [
  '#9575cd',
  '#FFB6C1',
  '#90CAF9',
  '#A5D6A7',
  '#FFE082',
  '#CE93D8',
  '#bdbdbd',
];

export const Avatar: React.FC<AvatarProps> = ({
  profileUrl,
  id,
  title,
  style,
  size = 40,
  icon,
  iconColor = '#000',
}) => {
  const initials = getNameInitials(title || '') || '#';
  const backgroundColor =
    avatarRandomColors[hash(id || title, avatarRandomColors.length)];

  return profileUrl ? (
    <MUIAvatar src={profileUrl} sx={{ width: size, height: size, ...style }} />
  ) : icon ? (
    <MUIAvatar
      sx={{
        width: size,
        height: size,
        backgroundColor: 'transparent',
        color: iconColor,
        ...style,
      }}
    >
      {icon}
    </MUIAvatar>
  ) : (
    <MUIAvatar
      sx={{
        width: size,
        height: size,
        bgcolor: backgroundColor,
        color: '#fff',
        fontSize: size * 0.4,
        ...style,
      }}
    >
      {initials}
    </MUIAvatar>
  );
};
