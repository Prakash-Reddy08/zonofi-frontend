import React from 'react';
import { Avatar as RNPAvatar } from 'react-native-paper';
import { colors, globalStyles } from '../styles';
import { hash } from '../helpers';
import { StyleProp, TextStyle, ViewStyle } from 'react-native';

export interface AvatarProps {
  profileUrl?: string;
  title: string;
  styles?: StyleProp<ViewStyle>;
  labelStyles?: StyleProp<TextStyle>;
  size?: number;
}

export const Avatar: React.FC<AvatarProps> = ({
  profileUrl,
  title,
  styles = { marginHorizontal: 12 },
  size = 40,
  labelStyles,
}) => {
  const backGrounds = colors.lightTheme.avatarRandomColors;
  const bgColor = backGrounds[hash(title, backGrounds.length)];

  return profileUrl ? (
    <RNPAvatar.Image
      source={{
        uri: profileUrl,
      }}
      size={size}
      style={[globalStyles.mH12]}
    />
  ) : (
    <RNPAvatar.Text
      label={title?.slice(0, 2)?.toLocaleUpperCase() || '#'}
      size={size}
      labelStyle={[
        globalStyles.ttHovesMedium16,
        { color: colors['lightTheme'].avatarText },
        labelStyles,
      ]}
      style={[styles, { backgroundColor: bgColor }]}
    />
  );
};
