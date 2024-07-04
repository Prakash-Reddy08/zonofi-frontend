import { ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import Icon from 'react-native-easy-icon';
import { IconType } from 'react-native-easy-icon/src/Icon';

interface PriceListCodeProps {
  title: string;
  fontSize?: string;
  titleColor?: string;
  iconProps?: {
    text?: string;
    textColor?: string;
    size?: number;
    iconName?: string;
    iconType?: IconType;
    iconColor?: string;
  };
}

const IconWithText = (props: PriceListCodeProps) => {
  const { title, iconProps, fontSize, titleColor } = props;
  const {
    text,
    textColor,
    iconColor = '',
    iconName = '',
    iconType = 'antdesign',
    size = 12,
  } = iconProps || {};
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const getIcon = () => {
    return (
      <Icon type={iconType} color={iconColor} name={iconName} size={size} />
    );
  };

  return (
    <div onClick={() => {}}>
      <span
        style={{
          ...theme.fontConfig.regular,
          fontSize: `${fontSize || '14px'}`,
          color: titleColor || '#2C9AD9',
          textDecoration: 'underline',
          cursor: 'pointer',
        }}
      >
        {title}
      </span>
      <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
        {getIcon()}
        <span
          style={{
            ...theme.fontConfig.regular,
            fontSize: '12px',
            color: `${textColor}`,
          }}
        >
          {text}
        </span>
      </div>
    </div>
  );
};

export default IconWithText;
