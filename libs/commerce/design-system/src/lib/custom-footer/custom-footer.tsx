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
}

export const CustomFooter: React.FC<CustomFooterProps> = ({ left, right }) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <View
      style={{
        zIndex: 9999,
        flexDirection: 'row',
        position: 'absolute',
        bottom: 30,
        width: '100%',
      }}
    >
      <View
        style={{
          width: '99%',
          borderRadius: 6,
          backgroundColor: theme.feed.background,
          paddingVertical: 10,
          paddingHorizontal: 15,
          justifyContent: 'space-between',
          flexDirection: 'row',
          alignItems: 'center',
          borderColor: '#2B355F1A',
          borderWidth: 1,
          shadowColor: "#000",
          shadowOffset: {
            width: 1,
            height: -2,
          },
          shadowOpacity: 0.15,
          shadowRadius: 8,
          elevation: 6,
        }}
      >
        {left}
        {right}
      </View>
    </View>
  );
};

export default CustomFooter;
