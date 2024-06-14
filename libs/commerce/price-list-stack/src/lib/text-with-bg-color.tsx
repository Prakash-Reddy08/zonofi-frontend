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

  // const getColor = () => {
  //   if (status === 'EXPIRED') {
  //     return {
  //       bColor: '#C935321A',
  //       fColor: '#C93532',
  //     };
  //   } else if (status === 'SCHEDULED') {
  //     return {
  //       bColor: '#DBE9FF',
  //       fColor: '#0067FF',
  //     };
  //   } else if (status === 'DRAFT') {
  //     return {
  //       bColor: '#F1F2F4',
  //       fClolr: '#626F86',
  //     };
  //   }

  //   return { bColor: '#4F9E521A', fColor: '#4F9E52' };
  // };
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
