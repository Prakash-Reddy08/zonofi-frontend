import React, { useContext } from 'react';
import ReactAvatar from 'react-avatar';
import { fontConfig } from '../fonts/fonts';
import { colors } from '../colors/colors';
import { ThemeContext } from '../contexts/ThemeContext';
import { hash } from '@zonofi/common';

export interface AvatarNewProps {
  profileUrl?: string;
  title: string;
  size?: number;
  cfa?: boolean;
  emoji?: string;
}

export const AvatarNew: React.FC<AvatarNewProps> = ({
  profileUrl,
  title,
  size = 32,
  cfa,
  emoji,
}) => {
  const theme = useContext(ThemeContext).theme;
  const backgrounds = [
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

  const textColors = [
    colors.metallicSunburst.color,
    colors.hollyHock.color,
    colors.darkOliveGreen.color,
    colors.maroon.color,
    colors.queenBlue.color,
    colors.palmLeaf.color,
    colors.navyBlue.color,
    colors.mediumTeal.color,
    colors.gunmetalGray.color,
    colors.milkChocolate.color,
  ];
  const bgColor = backgrounds[hash(title, backgrounds.length)];
  const index = backgrounds?.indexOf(bgColor);
  const textColor = textColors[index];

  const avatarSize = Math.max(size, 30);
  const textRatio = avatarSize / 25;

  console.log('textRatio', textRatio);
  return profileUrl ? (
    <img
      src={profileUrl}
      alt={title}
      width={avatarSize}
      height={avatarSize}
      style={{
        borderRadius: '50%',
        objectFit: 'cover',
        minWidth: avatarSize,
        minHeight: avatarSize,
        backgroundColor: emoji ? bgColor : 'transparent',
      }}
    />
  ) : (
    <ReactAvatar
      src={profileUrl ?? ''}
      name={cfa ? title.slice(0, 2).toUpperCase() : title[0]}
      size={avatarSize?.toString()}
      round={true}
      color={bgColor}
      fgColor={textColor}
      textSizeRatio={1.34}
      style={{
        minWidth: 30,
        minHeight: 30,
        ...fontConfig.default.regular,
      }}
    />
  );
};
