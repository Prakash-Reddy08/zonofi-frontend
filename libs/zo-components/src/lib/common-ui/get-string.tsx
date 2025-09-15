import React, { useContext } from 'react';
import { Avatar } from '@zonofi/shared';
interface getStringProps {
  text: string;
  fontSize?: string;
  fontStyle?: 'semibold' | 'regular' | 'bold';
  fontColor?: string;
  style?: React.CSSProperties;
  showAvatar?: boolean;
  showTextUnderLine?: boolean;
  onClick?: () => void;
  className?: string;
  Icon?:
    | React.FunctionComponent<
        React.SVGProps<SVGSVGElement> & {
          title?: string;
        }
      >
    | string;
  isTextCentered?: boolean;
  size?: number;
}
export const GetString: React.FC<getStringProps> = ({
  text,
  fontSize,
  fontStyle,
  fontColor,
  onClick,
  style,
  size,
  isTextCentered,
  showAvatar = false,
  showTextUnderLine = false,
  className,
  Icon = null,
}) => {
  const fontConfig =
    fontStyle === 'bold'
      ? 'primary-font-bold'
      : fontStyle === 'semibold'
        ? 'primary-font-semibold'
        : 'primary-font-regular';
  return (
    <div
      className={className && className}
      style={{
        display: 'flex',
        gap: '8px',
        alignItems: 'center',
        ...(isTextCentered ? { alignSelf: 'center' } : {}),
      }}
      onClick={() => onClick && onClick()}
    >
      {showAvatar && <Avatar size={24} cfa={true} title={text} />}
      {Icon && typeof Icon === 'string' ? (
        <img alt="img" src={Icon} width={size} height={size} />
      ) : (
        Icon && <Icon width={size} height={size} color={fontColor} />
      )}
      <span
        style={{
          fontSize: fontSize || '14px',
          color: fontColor || '#000',
          overflowWrap: 'anywhere',
          // textTransform: 'capitalize',
          textDecoration: showTextUnderLine ? 'underline' : '',
          ...style,
        }}
        className={fontConfig}
      >
        {text}
      </span>
    </div>
  );
};
