import { fontConfig } from '../fonts/fonts';
import { colors } from '../colors/colors';
import React from 'react';

import { Avatar as RNPAvatar } from 'react-native-paper';
import { heightPercentageToDPBoundsViewPort as hvp, hash } from '../helpers';

/* eslint-disable-next-line */
export interface AvatarProps {
  profileUrl?: string;
  title: string;
  size?: number;
}

export const Avatar: React.FC<AvatarProps> = ({
  profileUrl,
  title,
  size = 25,
}) => {
  const backGrounds = [
    colors.pastelRed.color,
    colors.chineseGold.color,
    colors.middleBlue.color,
    colors.acidGreen.color,
    colors.titaniumYellow.color,
    colors.seaGreenCrayola.color,
    colors.vividOrchid.color,
    colors.blue.color,
    colors.byzontine.color,
    colors.uclaBlue.color,
  ];
  const bgColor = backGrounds[hash(title, backGrounds.length)];

  return profileUrl ? (
    <RNPAvatar.Image
      source={{
        uri: profileUrl,
      }}
      size={hvp(size)}
    />
  ) : (
    <RNPAvatar.Text
      label={title[0]}
      size={hvp(size)}
      labelStyle={{
        ...fontConfig.default.bold,
        lineHeight: hvp(size) * 0.55,
        color: colors.white.color,
      }}
      style={{ backgroundColor: bgColor }}
    />
  );
};
