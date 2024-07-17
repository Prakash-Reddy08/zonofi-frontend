import React, { useContext } from 'react';
import { ThemeContext } from '@zonofi/shared';

interface TexitWithBgColorProps {
  text: string;
  bgColor: string;
  fontColor: string;
  icon?: React.JSX.Element;
}

export const TexitWithBgColor = (props: TexitWithBgColorProps) => {
  const { text, bgColor, fontColor, icon } = props;

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <div
      style={{
        ...theme.fontConfig.semiBold,
        width: 'fit-content',
        whiteSpace: 'nowrap',
        backgroundColor: `${bgColor}`,
        color: `${fontColor}`,
        fontSize: '12px',
        padding: '2px 4px',
        borderRadius: '4px',
        display: 'flex',
        alignItems: 'center',
        gap: '4px',
      }}
    >
      {icon && icon}
      {text}
    </div>
  );
};

export default TexitWithBgColor;
