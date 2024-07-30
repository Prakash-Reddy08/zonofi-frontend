import { COMMS_SVGS } from '@zonofi/communication-components';
import React, { useContext } from 'react';
import './avatar.scss';
import { Emoji } from 'emoji-picker-react';
import { SHARED_SVGS, ThemeContext, colors } from '@zonofi/shared';
import { getNameInitials } from '@zonofi/pubnub-common';
import { hash } from '@zonofi/common';

interface AvatarProps {
  id: string;
  title?: string;
  imgUrl?: string;
  size: 'small' | 'below_medium' | 'medium' | 'large' | 'mini' | 'x_mini';
  emoji?: string;
  source?: string;
  fontClass?: string;

}

export const Avatar: React.FC<AvatarProps> = ({
  id,
  title,
  imgUrl,
  size,
  emoji,
  source = '',
  fontClass,
}) => {
  const fontSize = { small: 14, below_medium: 18, medium: 24, large: 28, mini: 10, x_mini: 8 };
  const { theme } = useContext(ThemeContext);
  const backGrounds = [
    // colors.lightGoldenrodYellow.color,
    // colors.paleLavenderPink.color,
    // colors.alabaster.color,
    // colors.roseQuartz.color,
    // colors.powderBlue.color,
    // colors.paleGreen.color,
    // colors.periwinkle.color,
    // colors.lightCyan.color,
    // colors.lightSteelBlue.color,
    // colors.antiqueWhite.color,
    // colors.lightGoldenrodYellow.color,
    colors.avatarColor1.color,
    colors.avatarColor2.color,
    colors.avatarColor3.color,
    colors.avatarColor4.color,
    colors.avatarColor5.color,
    colors.avatarColor6.color,
    colors.avatarColor7.color,
    colors.avatarColor8.color,
    colors.avatarColor9.color,
    colors.avatarColor10.color,
  ];

  const bgColor = backGrounds[hash(title, backGrounds.length)];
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
              backgroundColor: bgColor,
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
          className={fontClass ? fontClass : "comms-avatar-font-size"}
        >
          {getNameInitials(title || id)}
        </div>
      )}
    </div>
  );
};
