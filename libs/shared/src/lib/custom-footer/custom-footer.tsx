import { ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { View, Text } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface CustomFooterProps {
  left: JSX.Element;
  right: JSX.Element;
  top?: string;
  width?: string;
}

export const CustomFooter: React.FC<CustomFooterProps> = ({
  left,
  right,
  top,
  width,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <View
      style={{
        zIndex: 999999,
        top,
        position: 'absolute',
        bottom: 8,
        width: width ? width : '100%',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <View
        style={{
          width: '98%',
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
        }}
      >
        {left}
        {right}
      </View>
    </View>
  );
};

export default CustomFooter;
