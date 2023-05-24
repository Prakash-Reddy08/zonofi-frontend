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
  cfa?: boolean;
}

export const Avatar: React.FC<AvatarProps> = ({
  profileUrl,
  title,
  size = 25,
  cfa,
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

  const cfaBackGrounds = [
    colors.forestGreen.primary,
    colors.queenBlue.color,
    colors.burntUmber.color,
    colors.cadetBlue.primary,
    colors.palmLeaf.color,
    colors.boysenBerry.color,
  ];
  const bgColor = cfa
    ? cfaBackGrounds[hash(title, cfaBackGrounds.length)]
    : backGrounds[hash(title, backGrounds.length)];

  return profileUrl ? (
    <RNPAvatar.Image
      source={{
        uri: profileUrl,
      }}
      size={hvp(size)}
    />
  ) : (
    <RNPAvatar.Text
      label={cfa ? title?.slice(0, 2) : title[0]}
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
