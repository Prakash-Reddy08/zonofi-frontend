// NATIVE
import React from 'react';
import { Text, View, Image } from 'react-native';
import { avatarSizes, avatarStyles, fontSizeRatios } from './avatar.styles';
import {
  AvatarProps,
  getBackgroundColor,
  getEmojiFromId,
  getNameInitials,
} from './avatar-common';
import { ChatSVGS } from '../assets';

export const Avatar: React.FC<AvatarProps> = ({
  id,
  size,
  title,
  variant,
  emojiId = '',
  imgUrl,
}) => {
  const bgColor = getBackgroundColor(title || id);
  const display = getEmojiFromId(emojiId) || getNameInitials(title || id);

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
