import React, { useMemo, useState } from 'react';
import { View, Image } from 'react-native';
import {
  AvatarProps,
  ChatSVGS,
  getBackgroundColor,
  getEmojiFromUnicode,
} from '@zonofi/chats-common';
import { avatarSizes, avatarStyles, fontSizeRatios } from './styles';
import { Text } from '../text';
import { getNameInitials, getConfigValue } from '@zonofi/common';
import { getWorkspaceId, store } from '@zonofi/seller-rtk-store';

export const Avatar: React.FC<AvatarProps> = ({
  id,
  size,
  title,
  variant = 'user',
  emojiId = '',
  imgUrl,
  isChannel = false,
}) => {
  const [isImageError, setIsImageError] = useState(false);

  const bgColor = getBackgroundColor(id);
  const display = getEmojiFromUnicode(emojiId) || getNameInitials(title || id);
  const workspaceId = getWorkspaceId(store.getState());

  // Build the media URL (same as web)
  const mediaSrc = useMemo(() => {
    if (imgUrl) return imgUrl;
    if (workspaceId && isChannel) {
      const baseUrl = getConfigValue('S3_PUBLIC_BUCKET');
      return `${baseUrl}/workspaces/${workspaceId}/channels/${id}/profilePic.jpeg`;
    }
    return undefined;
  }, [imgUrl, workspaceId, id, isChannel]);

  const renderFallback = () => (
    <Text style={[avatarStyles.avatarText, avatarStyles[`font_${size}`]]}>
      {display}
    </Text>
  );

  const renderImage = () =>
    mediaSrc && !isImageError ? (
      <Image
        source={{ uri: mediaSrc }}
        style={[
          avatarStyles.avatarImage,
          {
            height: avatarSizes[size],
            width: avatarSizes[size],
            borderRadius: avatarSizes[size] / 2,
          },
        ]}
        onError={() => setIsImageError(true)}
      />
    ) : (
      renderFallback()
    );

  return (
    <View
      style={[
        avatarStyles.avatar,
        avatarStyles[`avatar_${size}`],
        {
          backgroundColor: ['user', 'locked'].includes(variant)
            ? bgColor
            : 'transparent',
        },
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
      ) : (
        renderImage()
      )}
    </View>
  );
};
