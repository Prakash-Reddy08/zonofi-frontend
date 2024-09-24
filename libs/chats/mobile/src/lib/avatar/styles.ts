import { StyleSheet } from 'react-native';
import { AvatarSizes } from '@zonofi/chats-common';

type AvatarSizeDimensions = {
  [key in AvatarSizes]: number;
};

export const avatarSizes: AvatarSizeDimensions = {
  x_mini: 16,
  mini: 20,
  small: 36,
  medium: 43,
  large: 80,
};

export const fontSizeRatios: AvatarSizeDimensions = {
  x_mini: 0.5,
  mini: 0.6,
  small: 0.44,
  medium: 0.48,
  large: 0.4,
};

export const avatarStyles = StyleSheet.create({
  avatar: {
    alignItems: 'center',
    borderRadius: 90,
    color: '#00000099',
    justifyContent: 'center',
    marginVertical: 2,
    marginHorizontal: 8,
  },
  avatar_small: {
    height: avatarSizes['small'],
    width: avatarSizes['small'],
  },
  avatar_medium: {
    height: avatarSizes['medium'],
    width: avatarSizes['medium'],
  },
  avatar_large: {
    height: avatarSizes['large'],
    width: avatarSizes['large'],
  },
  avatar_mini: {
    height: avatarSizes['mini'],
    width: avatarSizes['mini'],
  },
  avatar_x_mini: {
    height: avatarSizes['x_mini'],
    width: avatarSizes['x_mini'],
  },
  font_x_mini: { fontSize: avatarSizes['x_mini'] * fontSizeRatios['x_mini'] },
  font_mini: { fontSize: avatarSizes['mini'] * fontSizeRatios['mini'] },
  font_small: { fontSize: avatarSizes['small'] * fontSizeRatios['small'] },
  font_medium: { fontSize: avatarSizes['medium'] * fontSizeRatios['medium'] },
  font_large: { fontSize: avatarSizes['large'] * fontSizeRatios['large'] },
  bot_avatar: {
    backgroundColor: '#F4F0FF',
    borderColor: '#4500FF',
    borderWidth: 1,
  },
  whatsapp_avatar: {
    backgroundColor: 'transparent',
  },
  user_avatar: {},
  locked_avatar: {},
  avatarText: {
    color: '#00000099',
  },
  avatarImage: {
    borderRadius: 90,
  },
});
