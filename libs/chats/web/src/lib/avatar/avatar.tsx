import React, { useState, useMemo } from 'react';
import './avatar.scss';
import { getConfigValue, getNameInitials } from '@zonofi/common';
import {
  AvatarProps,
  ChatSVGS,
  getBackgroundColor,
  getEmojiFromUnicode,
} from '@zonofi/chats-common';
import { getWorkspaceId, store } from '@zonofi/seller-rtk-store';

export const Avatar: React.FC<AvatarProps> = ({
  id,
  size,
  title,
  variant = 'user',
  emojiId = '',
  imgUrl,
  className = '',
  isChannel = false,
}) => {
  const [isImageError, setIsImageError] = useState(false);

  const bgColor = getBackgroundColor(id);
  const display = getEmojiFromUnicode(emojiId) || getNameInitials(title || id);
  const workspaceId = getWorkspaceId(store.getState());

  // Build the media URL: use imgUrl or fallback S3 path
  const mediaSrc = useMemo(() => {
    if (imgUrl) return imgUrl;
    if (workspaceId && isChannel) {
      const baseUrl = getConfigValue('S3_PUBLIC_BUCKET');
      return `${baseUrl}/workspaces/${workspaceId}/channels/${id}/profilePic.jpeg`;
    }
    return undefined;
  }, [imgUrl, workspaceId, id, isChannel]);

  const renderFallback = () => (
    <span className={`avatar-text comms-avatar-font-size-${size}`}>
      {display}
    </span>
  );

  const renderImage = () =>
    mediaSrc && !isImageError ? (
      <img
        src={mediaSrc}
        alt="User avatar"
        className={`avatar-image pn-avatar__${size}`}
        onError={() => setIsImageError(true)}
        loading="lazy"
        referrerPolicy="no-referrer"
      />
    ) : (
      renderFallback()
    );

  return (
    <div
      className={`pn-avatar pn-avatar__${size} ${variant}-avatar ${className} primary-font-regular`}
      style={
        ['user', 'locked'].includes(variant)
          ? { backgroundColor: bgColor }
          : undefined
      }
    >
      {variant === 'whatsapp' ? (
        <img
          src={ChatSVGS.WhatsappIcon}
          alt="whatsapp-user"
          className={`pn-avatar__${size}`}
        />
      ) : variant === 'bot' ? (
        <img
          src={ChatSVGS.ZoeyIcon}
          alt="bot-user"
          className={`pn-bot-avatar__${size}`}
        />
      ) : variant === 'locked' ? (
        <img
          src={ChatSVGS.Lock}
          alt="locked-user"
          className={`pn-bot-avatar__${size}`}
        />
      ) : (
        renderImage()
      )}
    </div>
  );
};
