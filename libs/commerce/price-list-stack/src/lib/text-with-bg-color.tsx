import React, { useContext } from 'react';
import { ThemeContext } from '@zonofi/shared';

interface TexitWithBgColorProps {
  text: string;
  bgColor: string;
  fontColor: string
}

export const TexitWithBgColor = (props: TexitWithBgColorProps) => {
  const { text, bgColor, fontColor } = props;

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <div
      style={{
        ...theme.fontConfig.semiBold,
        backgroundColor: `${bgColor}`,
        color: `${fontColor}`,
        fontSize: '12px',
        padding: '2px 4px',
        borderRadius: '4px',
      }}
    >
      {text}
    </div>
  );
};

export default TexitWithBgColor;
