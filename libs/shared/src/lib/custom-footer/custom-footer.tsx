import { ThemeContext } from '../contexts/ThemeContext';
import React, { useContext } from 'react';
import { DimensionValue, View } from 'react-native';

/* eslint-disable-next-line */
export interface CustomFooterProps {
  left: JSX.Element;
  right: JSX.Element;
  top?: DimensionValue;
  width?: DimensionValue;
  customStyles?: React.CSSProperties;
  footerWidth?: string;
  marginLeft?: string;
  marginRight?: string;
}

export const CustomFooter: React.FC<CustomFooterProps> = ({
  left,
  right,
  top,
  width,
  customStyles,
  footerWidth,
  marginLeft,
  marginRight,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <View
      //@ts-ignore
      style={{
        zIndex: 999999,
        top,
        position: 'absolute',
        bottom: 8,
        width: width ? width : '100%',
        justifyContent: 'center',
        alignItems: 'center',
        ...customStyles,
      }}
    >
      <View
        //@ts-ignore
        style={{
          width: footerWidth ?? '98%',
          height: 55,
          borderRadius: 12,
          backgroundColor: theme.feed.background,
          justifyContent: 'space-between',
          paddingHorizontal: 10,
          flexDirection: 'row',
          alignItems: 'center',
          borderColor: '#2B355F1A',
          borderWidth: 1,
          shadowColor: '#000000',
          shadowOffset: {
            width: 0,
            height: -2,
          },
          shadowOpacity: 0.2,
          shadowRadius: 8,
          elevation: 2,
          marginLeft: marginLeft ?? 'auto',
          marginRight: marginRight ?? 'auto',
        }}
      >
        {left}
        {right}
      </View>
    </View>
  );
};

export default CustomFooter;
