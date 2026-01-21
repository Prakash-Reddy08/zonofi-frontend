import React from 'react';
import './avatar.scss';
import { getNameInitials } from '@zonofi/simulator-common';
import {
  AvatarProps,
  ChatSVGS,
  getBackgroundColor,
  getEmojiFromUnicode,
} from '@zonofi/simulator-chats-common';

export const Avatar: React.FC<AvatarProps> = ({
  id,
  size,
  title,
  variant = 'user',
  emojiId = '',
  imgUrl,
  className = '',
}) => {
  const bgColor = getBackgroundColor(id);
  const display = getEmojiFromUnicode(emojiId) || getNameInitials(title || id);
  return (
    <div
      className={`pn-avatar pn-avatar__${size} ${variant}-avatar ${className} tertiary-font-regular`}
      style={
        ['user', 'locked'].includes(variant) ? { backgroundColor: bgColor } : {}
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
      ) : imgUrl ? (
        <img
          src={imgUrl}
          alt="User avatar"
          className={`avatar-image pn-avatar__${size}`}
        />
      ) : (
        <span
          className={`avatar-text comms-avatar-font-size-${size}`}
          // style={theme.fontConfig.regular}
        >
          {display}
        </span>
      )}
    </div>
  );
};
