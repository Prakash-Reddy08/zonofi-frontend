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
  size: 'small' | 'medium' | 'large';
  emoji?: string;
}

export const Avatar: React.FC<AvatarProps> = ({
  id,
  title,
  imgUrl,
  size,
  emoji,
}) => {
  return (
    <div
      className={`pn-avatar pn-avatar__${size}`}
      style={{ backgroundColor: getPredefinedColor(id) }}
    >
      {imgUrl ? (
        <img src={imgUrl} alt="User avatar" />
      ) : emoji ? (
        <Emoji unified={emoji} />
      ) : (
        getNameInitials(title || id)
      )}
    </div>
  );
};
