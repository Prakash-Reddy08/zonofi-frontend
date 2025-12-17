import { ThemeContext } from '@zonofi/shared';
import React, { FunctionComponent, SVGProps, useContext } from 'react';

interface HeaderWithIconProps {
  heading: {
    text: string;
    fontColor?: string;
    fontSize?: string;
    fontStyle?: 'semibold' | 'regular';
    icon?:
      | string
      | FunctionComponent<
          SVGProps<SVGSVGElement> & { title?: string | undefined }
        >;
    size?: number;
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
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '4px',
        minWidth: '50%',
      }}
    >
      <span
        style={{
          display: 'flex',
          flexDirection: 'row',
          gap: '8px',
          alignItems: 'center',
        }}
      >
        {heading.icon &&
          (typeof heading?.icon === 'string' ? (
            <img
              alt="img"
              src={heading?.icon}
              height={heading?.size ?? 16}
              width={heading?.size ?? 16}
            />
          ) : (
            <heading.icon
              color="#676769"
              height={heading?.size ?? 16}
              width={heading?.size ?? 16}
            />
          ))}
        <span
          style={{
            ...headFontConfig,
            fontSize: heading?.fontSize || '12px',
            color: heading?.fontColor || '#8C8C8C',
          }}
        >
          {heading?.text ?? '-'}
        </span>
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
              color: fontColor || '#262626',
              marginLeft: 23,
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
