import React from 'react';

interface getStringProps {
  text: string;
  fontSize?: string;
  fontStyle?: 'semibold' | 'regular';
  fontColor?: string;
  marginTop?: string;
  marginBottom?: string;
  onClick?: () => void;
  style?: React.CSSProperties;
}
const GetString: React.FC<getStringProps> = ({
  text,
  fontSize,
  fontStyle,
  marginTop,
  marginBottom,
  fontColor,
  onClick,
  style,
}) => {
  const fontConfig =
    fontStyle === 'semibold'
      ? { fontFamily: 'Segoe-UI-VF', fontWeight: 500 }
      : { fontFamily: 'Segoe-UI-VF' };
  return (
    <span
      onClick={() => onClick && onClick()}
      style={{
        ...fontConfig,
        fontSize: fontSize || '14px',
        color: fontColor || '#1D1D22',
        marginBottom: marginBottom || '6px',
        marginTop: marginTop || '12px',
        overflowWrap: 'anywhere',
        ...style,
      }}
    >
      {text}
    </span>
  );
};

export default GetString;
