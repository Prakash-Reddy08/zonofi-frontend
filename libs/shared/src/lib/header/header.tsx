import { colors } from '@zonofi/seller-design-system';
import { fontConfig, SvgAsset, SVGS } from '@zonofi/zono-money-design-system';

import React from 'react';

import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { useHeaderHeight } from '@react-navigation/elements';

/* eslint-disable-next-line */
export interface HeaderProps {
  leftContainer?: JSX.Element;
  rightContainer?: JSX.Element | undefined;
}

export const Header: React.FC<HeaderProps> = ({
  leftContainer,
  rightContainer,
}) => {
  const headerHeight = useHeaderHeight();
  return (
    <View style={[styles.container, { height: headerHeight }]}>
      {leftContainer && leftContainer}
      {rightContainer && rightContainer}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.richBlack.color,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: wp(3),
    alignContent: 'center',
  },
});
