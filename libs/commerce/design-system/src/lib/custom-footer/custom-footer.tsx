import { ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { View, Text } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface CustomFooterProps {
  left: string;
  right: JSX.Element;
}

export const CustomFooter: React.FC<CustomFooterProps> = ({ left, right }) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <View
      style={{
        zIndex: 9999,
        width: wp(91),
        height: hp(7),
        borderRadius: 6,
        backgroundColor: theme.feed.background,
        marginHorizontal: wp(1),
        justifyContent: 'space-between',
        paddingHorizontal: wp(0.5),
        position: 'absolute',
        bottom: 20,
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
      <Text
        style={{
          color: theme.text.primary,
          fontFamily: theme.fontConfig.bold.fontFamily,
        }}
      >
        {left}
      </Text>
      {right}
    </View>
  );
};

export default CustomFooter;
