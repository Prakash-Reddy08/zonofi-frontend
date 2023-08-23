import React from 'react';
import { Avatar as RNPAvatar } from 'react-native-paper';
import { colors, globalStyles } from '../styles';
import { hash } from '../helpers';

export interface AvatarProps {
  profileUrl?: string;
  title: string;
}

export const Avatar: React.FC<AvatarProps> = ({ profileUrl, title }) => {
  const backGrounds = colors.lightTheme.avatarRandomColors;
  const bgColor = backGrounds[hash(title, backGrounds.length)];

  return profileUrl ? (
    <RNPAvatar.Image
      source={{
        uri: profileUrl,
      }}
      size={40}
      style={[globalStyles.mH12]}
    />
  ) : (
    <RNPAvatar.Text
      label={title.slice(0, 2)}
      size={40}
      labelStyle={[globalStyles.poppinBold16]}
      style={[globalStyles.mH12, { backgroundColor: bgColor }]}
    />
  );
};
