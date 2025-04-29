import React from 'react';
import { Avatar as RNPAvatar } from 'react-native-paper';
import { colors, globalStyles } from '../styles';
import { StyleProp, TextStyle, ViewStyle } from 'react-native';
import { hash, getNameInitials } from '@zonofi/common';

export interface AvatarProps {
  profileUrl?: string;
  id?: string;
  title?: string;
  styles?: StyleProp<ViewStyle>;
  labelStyles?: StyleProp<TextStyle>;
  size?: number;
  icon?: boolean | string;
  iconColor?: string;
}

export const Avatar: React.FC<AvatarProps> = ({
  profileUrl,
  title,
  styles = { marginHorizontal: 12 },
  size = 40,
  labelStyles,
  icon,
  iconColor = colors['lightTheme'].secondaryBlack,
  id,
}) => {
  const backGrounds = colors.lightTheme.avatarRandomColors;
  const bgColor = backGrounds[hash(id || title, backGrounds.length)];

  return profileUrl ? (
    <RNPAvatar.Image
      source={{
        uri: profileUrl,
      }}
      size={size}
      style={styles}
    />
  ) : icon ? (
    <RNPAvatar.Icon
      size={size}
      style={styles}
      color={iconColor}
      icon={icon as string}
    />
  ) : (
    <RNPAvatar.Text
      label={getNameInitials(title || '') || '#'}
      size={size}
      labelStyle={[
        globalStyles.ttHovesMedium14,
        { color: colors['lightTheme'].avatarText },
        labelStyles,
      ]}
      style={[styles, { backgroundColor: bgColor }]}
    />
  );
};
