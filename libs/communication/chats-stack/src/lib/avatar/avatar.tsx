import {
  getNameInitials,
  getPredefinedColor,
} from '@zonofi/communication-components';
import React from 'react';
import './avatar.scss';
import { Emoji } from 'emoji-picker-react';
import { SHARED_SVGS } from '@zonofi/shared';

interface AvatarProps {
  id: string;
  title?: string;
  imgUrl?: string;
  size: 'small' | 'medium' | 'large' | 'mini' | 'x_mini';
  emoji?: string;
  source?: string;
}

export const Avatar: React.FC<AvatarProps> = ({
  id,
  title,
  imgUrl,
  size,
  emoji,
  source = '',
}) => {
  const fontSize = { small: 14, medium: 24, large: 32, mini: 10, x_mini: 8 };
  return (
    <div
      className={`pn-avatar pn-avatar__${size}`}
      style={{
        backgroundColor: getPredefinedColor(id),
      }}
    >
      {source === 'whatsapp' ? (
        <img
          src={SHARED_SVGS.WhatsAppIcon}
          alt="User avatar"
          height={fontSize[size]}
          width={fontSize[size]}
        />
      ) : imgUrl ? (
        <img
          src={imgUrl}
          alt="User avatar"
          height={fontSize[size]}
          width={fontSize[size]}
        />
      ) : emoji ? (
        <Emoji unified={emoji} size={fontSize[size]} />
      ) : (
        <div style={{ fontSize: fontSize[size] }}>
          {getNameInitials(title || id)}
        </div>
      )}
    </div>
  );
};
