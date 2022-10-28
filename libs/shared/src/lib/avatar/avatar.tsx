import { colors, fontConfig } from '@zonofi/seller-design-system';
import React from 'react';

import { Avatar as RNPAvatar } from 'react-native-paper';
import { hash, heightPercentageToDPBoundsViewPort as hvp } from '../helpers';

/* eslint-disable-next-line */
export interface AvatarProps {
  profileUrl?: string;
  title: string;
}

export const Avatar: React.FC<AvatarProps> = ({ profileUrl, title }) => {
  // import the script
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
      size={hvp(20)}
    />
  ) : (
    <RNPAvatar.Text
      label={title[0]}
      size={hvp(25)}
      labelStyle={{
        ...fontConfig.default.bold,
        fontSize: 20,
        color: colors.white.color,
      }}
      style={{ backgroundColor: bgColor }}
    />
  );
};
