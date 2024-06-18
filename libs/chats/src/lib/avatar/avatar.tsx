// WEB
import React from 'react';
import {
  AvatarProps,
  getBackgroundColor,
  getEmojiFromId,
  getNameInitials,
} from './avatar-common';
import './avatar.scss';
import { ChatSVGS } from '../assets';
import { theme } from '@zonofi/common';

export const Avatar: React.FC<AvatarProps> = ({
  id,
  size,
  title,
  variant,
  emojiId = '',
  imgUrl,
}) => {
  const bgColor = getBackgroundColor(title);
  const display = getEmojiFromId(emojiId) || getNameInitials(title || id);
  return (
    <div
      className={`pn-avatar pn-avatar__${size} ${variant}-avatar`}
      style={variant === 'user' ? { backgroundColor: bgColor } : {}}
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
          className={`comms-avatar-font-size-${size}`}
        />
      ) : imgUrl ? (
        <img
          src={imgUrl}
          alt="User avatar"
          className={`avatar-image pn-avatar__${size}`}
        />
      ) : (
        <span
          className={`avatar-text comms-avatar-font-size-${size}`}
          style={theme.fontConfig.regular}
        >
          {display}
        </span>
      )}
    </div>
  );
};
