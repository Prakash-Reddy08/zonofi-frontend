import React, { useContext } from 'react';
import { ThemeContext } from '../../../../../../shared/src/lib/contexts/ThemeContext';

interface HeaderWithIconProps {
  heading: {
    text: string;
    fontColor?: string;
    fontSize?: string;
    fontStyle?: 'semibold' | 'regular';
  };
  subHead?: {
    text?: string;
    fontColor?: string;
    fontSize?: string;
    icon?: string;
  }[];
}

const HeaderWithIcon = (props: HeaderWithIconProps) => {
  const { heading, subHead } = props;
  const { theme } = useContext(ThemeContext);
  const headFontConfig =
    heading.fontStyle === 'semibold'
      ? { ...theme.fontConfig.semiBold }
      : { ...theme.fontConfig.regular };
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
      <span
        style={{
          ...headFontConfig,
          fontSize: heading?.fontSize || '12px',
          color: heading?.fontColor || '#676769',
        }}
      >
        {heading?.text}
      </span>
      {subHead?.map((item) => (
        <div style={{ display: 'flex', flexDirection: 'row', gap: '8px' }}>
          {item.icon && (
            <img alt="img" src={item.icon} height={'20px'} width={'20px'} />
          )}
          <span
            style={{
              ...theme.fontConfig.regular,
              fontSize: item?.fontSize || '14px',
              color: item?.fontColor || '#091E42',
            }}
          >
            {item?.text}
          </span>
        </div>
      ))}
    </div>
  );
};

export default HeaderWithIcon;
