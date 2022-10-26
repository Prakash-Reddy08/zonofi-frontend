import { colors } from '@zonofi/seller-design-system';
import { fontConfig, SvgAsset, SVGS } from '@zonofi/zono-money-design-system';

import React from 'react';

import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { heightPercentageToDPBoundsViewPort as hvp } from '../helpers';

/* eslint-disable-next-line */
export interface HeaderProps {
  leftContainer?: JSX.Element;
  rightContainer?: JSX.Element | undefined;
}

export const Header: React.FC<HeaderProps> = ({
  leftContainer,
  rightContainer,
}) => {
  return (
    <View style={styles.container}>
      {leftContainer && leftContainer}
      {rightContainer && rightContainer}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.richBlack.color,
    height: hvp(86),
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingHorizontal: wp(3),
    paddingBottom: hvp(10),
  },
});
