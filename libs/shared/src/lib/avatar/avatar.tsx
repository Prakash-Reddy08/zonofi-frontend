import { colors, fontConfig } from '@zonofi/seller-design-system';
import React from 'react';

import { Avatar as RNPAvatar } from 'react-native-paper';
import { heightPercentageToDPBoundsViewPort as hvp } from '../helpers';
const randomColor = require('randomcolor');

/* eslint-disable-next-line */
export interface AvatarProps {
  profileUrl?: string;
  title: string;
}

export const Avatar: React.FC<AvatarProps> = ({ profileUrl, title }) => {
  // import the script
  const color = randomColor();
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
      style={{ backgroundColor: color }}
    />
  );
};
