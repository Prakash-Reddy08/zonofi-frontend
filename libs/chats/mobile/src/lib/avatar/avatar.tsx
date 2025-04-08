import React from 'react';
import { View, Image } from 'react-native';
import {
  AvatarProps,
  ChatSVGS,
  getBackgroundColor,
  getEmojiFromUnicode,
} from '@zonofi/chats-common';
import { avatarSizes, avatarStyles, fontSizeRatios } from './styles';
import { Text } from '../text';
import { getNameInitials } from '@zonofi/common';

export const Avatar: React.FC<AvatarProps> = ({
  id,
  size,
  title,
  variant = 'user',
  emojiId = '',
  imgUrl,
}) => {
  const bgColor = getBackgroundColor(id);
  const display = getEmojiFromUnicode(emojiId) || getNameInitials(title || id);

  return (
    <View
      style={[
        avatarStyles.avatar,
        avatarStyles[`avatar_${size}`],
        { backgroundColor: bgColor },
        avatarStyles[`${variant}_avatar`],
      ]}
    >
      {variant === 'whatsapp' ? (
        <ChatSVGS.WhatsappIcon
          // @ts-ignore
          height={avatarSizes[size]}
          width={avatarSizes[size]}
        />
      ) : variant === 'bot' ? (
        <ChatSVGS.ZoeyIcon
          // @ts-ignore
          height={avatarSizes[size] * fontSizeRatios[size]}
          width={avatarSizes[size] * fontSizeRatios[size]}
        />
      ) : variant === 'locked' ? (
        <ChatSVGS.Lock
          // @ts-ignore
          height={avatarSizes[size] * fontSizeRatios[size]}
          width={avatarSizes[size] * fontSizeRatios[size]}
        />
      ) : imgUrl ? (
        <Image
          source={{ uri: imgUrl }}
          height={avatarSizes[size]}
          width={avatarSizes[size]}
          style={avatarStyles.avatarImage}
        />
      ) : (
        <Text style={[avatarStyles.avatarText, avatarStyles[`font_${size}`]]}>
          {display}
        </Text>
      )}
    </View>
  );
};
