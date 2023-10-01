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
}

export const CustomFooter: React.FC<CustomFooterProps> = ({ left, right, top }) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <View
      style={{
        zIndex: 999999,
        width: wp(91),
        height: hp(7),
        borderRadius: 6,
        top,
        backgroundColor: theme.feed.background,
        // marginHorizontal: wp(1),
        justifyContent: 'space-between',
        paddingHorizontal: wp(0.5),
        position: 'absolute',
        bottom:5,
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
        shadowRadius: 2,
        elevation: 2,
      }}
    >
      {left}
      {right}
    </View>
  );
};

export default CustomFooter;
