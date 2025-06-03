import { ThemeContext } from '@zonofi/shared';
import React, { FunctionComponent, SVGProps, useContext } from 'react';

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
    icon?:
      | string
      | FunctionComponent<
          SVGProps<SVGSVGElement> & { title?: string | undefined }
        >;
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
      {subHead?.map(({ icon: Icon, fontSize, fontColor, text }) => (
        <div style={{ display: 'flex', flexDirection: 'row', gap: '8px' }}>
          {Icon &&
            (typeof Icon === 'string' ? (
              <img alt="img" src={Icon} height={'20px'} width={'20px'} />
            ) : (
              <Icon color="#676769" height={'20px'} width={'20px'} />
            ))}
          <span
            style={{
              ...theme.fontConfig.regular,
              fontSize: fontSize || '14px',
              color: fontColor || '#091E42',
            }}
          >
            {text}
          </span>
        </div>
      ))}
    </div>
  );
};

export default HeaderWithIcon;
