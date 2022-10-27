import { colors, fontConfig } from '@zonofi/seller-design-system';
import React from 'react';

import { View, Text } from 'react-native';
import { Avatar as RNPAvatar } from 'react-native-paper';
import { heightPercentageToDPBoundsViewPort as hvp } from '../helpers';
let randomColor = require('randomcolor');

/* eslint-disable-next-line */
export interface AvatarProps {
  profileUrl?: string;
  title: string;
}

export const Avatar: React.FC<AvatarProps> = ({ profileUrl, title }) => {
  // import the script
  let color = randomColor();
  return profileUrl ? (
    <RNPAvatar.Image
      source={{
        uri: profileUrl,
      }}
      size={hvp(40)}
    />
  ) : (
    <RNPAvatar.Text
      label={title[0]}
      size={hvp(40)}
      labelStyle={{
        ...fontConfig.default.bold,
        fontSize: 26,
        color: colors.white.color,
      }}
      style={{ backgroundColor: color }}
    />
  );
};
