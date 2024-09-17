import React, { useContext } from 'react';
import { ThemeContext } from '@zonofi/shared';
interface getStringProps {
  text: string;
  fontSize?: string;
  fontStyle?: 'semibold' | 'regular';
  marginTop?: string;
  marginBottom?: string;
}
const GetString: React.FC<getStringProps> = ({
  text,
  fontSize,
  fontStyle,
  marginTop,
  marginBottom,
}) => {
  const { theme } = useContext(ThemeContext);
  const fontConfig =
    fontStyle === 'semibold'
      ? { ...theme.fontConfig.semiBold }
      : { ...theme.fontConfig.regular };
  return (
    <span
      style={{
        ...fontConfig,
        fontSize: fontSize || '14px',
        color: '#1D1D22',
        marginBottom: marginBottom || '6px',
        marginTop: marginTop || '12px',
        overflowWrap:'anywhere'
      }}
    >
      {text}
    </span>
  );
};

export default GetString;
