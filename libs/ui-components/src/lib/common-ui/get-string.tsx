import React, { useContext } from 'react';
import { Avatar, ThemeContext } from '@zonofi/shared';
interface getStringProps {
  text: string;
  fontSize?: string;
  fontStyle?: 'semibold' | 'regular';
  fontColor?: string;
  style?: React.CSSProperties;
  showAvatar?: boolean;
  showTextUnderLine?: boolean;
  onClick?: () => void;
}
export const GetString: React.FC<getStringProps> = ({
  text,
  fontSize,
  fontStyle,
  fontColor,
  onClick,
  style,
  showAvatar = false,
  showTextUnderLine = false,
}) => {
  const { theme } = useContext(ThemeContext);
  const fontConfig =
    fontStyle === 'semibold'
      ? { ...theme.fontConfig.semiBold }
      : { ...theme.fontConfig.regular };
  return (
    <div className="create-dispatch-customer-icon">
      {showAvatar && <Avatar size={24} cfa={true} title={text} />}
      <span
        onClick={() => onClick && onClick()}
        style={{
          ...fontConfig,
          fontSize: fontSize || '14px',
          color: fontColor || '#1D1D22',
          overflowWrap: 'anywhere',
          textTransform:'capitalize',
          textDecoration: showTextUnderLine ? 'underline' : '',
          ...style,
        }}
      >
        {text}
      </span>
    </div>
  );
};

