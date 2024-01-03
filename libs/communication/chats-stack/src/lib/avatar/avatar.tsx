import {
  getNameInitials,
  getPredefinedColor,
} from '@zonofi/communication-components';
import React from 'react';
import './avatar.scss';

interface AvatarProps {
  id: string;
  title?: string;
  imgUrl?: string;
  size: 'small' | 'medium' | 'large';
}

export const Avatar: React.FC<AvatarProps> = ({ id, title, imgUrl, size }) => {
  return (
    <div
      className={`pn-avatar pn-avatar__${size}`}
      style={{ backgroundColor: getPredefinedColor(id) }}
    >
      {imgUrl ? (
        <img src={imgUrl} alt="User avatar" />
      ) : (
        getNameInitials(title || id)
      )}
    </div>
  );
};
