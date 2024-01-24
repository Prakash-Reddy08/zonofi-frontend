import {
  getNameInitials,
  getPredefinedColor,
} from '@zonofi/communication-components';
import React from 'react';
import './avatar.scss';
import { Emoji } from 'emoji-picker-react';

interface AvatarProps {
  id: string;
  title?: string;
  imgUrl?: string;
  size: 'small' | 'medium' | 'large' | 'mini';
  emoji?: string;
}

export const Avatar: React.FC<AvatarProps> = ({
  id,
  title,
  imgUrl,
  size,
  emoji,
}) => {
  const fontSize = { small: 16, medium: 24, large: 32, mini: 10 };
  return (
    <div
      className={`pn-avatar pn-avatar__${size}`}
      style={{
        backgroundColor: getPredefinedColor(id),
      }}
    >
      {imgUrl ? (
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
