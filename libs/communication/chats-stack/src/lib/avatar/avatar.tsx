import {
  COMMS_SVGS,
  getNameInitials,
  getPredefinedColor,
} from '@zonofi/communication-components';
import React, { useContext } from 'react';
import './avatar.scss';
import { Emoji } from 'emoji-picker-react';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';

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
  const { theme } = useContext(ThemeContext);
  return (
    <div
      className={`pn-avatar pn-avatar__${size}`}
      style={
        title === 'bot'
          ? {
              backgroundColor: '#F4F0FF',
              border: '1px solid #4500FF',
            }
          : {
              backgroundColor: getPredefinedColor(id),
            }
      }
    >
      {source === 'whatsapp' ? (
        <img src={SHARED_SVGS.WhatsAppIcon} alt="User avatar" />
      ) : title === 'bot' ? (
        <COMMS_SVGS.ZoeyIcon />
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
        <div
          style={{ fontSize: fontSize[size], ...theme.fontConfig.regular }}
          className="comms-avatar-font-size"
        >
          {getNameInitials(title || id)}
        </div>
      )}
    </div>
  );
};
