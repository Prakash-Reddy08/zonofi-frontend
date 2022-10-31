import { fontConfig, SvgAsset, SVGS } from '@zonofi/zono-money-design-system';
import { colors } from '@zonofi/field-collection-design-system';
import React from 'react';

import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface HeaderProps {
  user: string;

}

export const Header: React.FC<HeaderProps> = ({
  user,

}) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.userContainer}>
        <SvgAsset SVGComponent={SVGS.UserIcon} height={28} width={28} />
        <Text style={styles.userName}>{user}</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.chineseBlack.color,
    height: hp(8),
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingHorizontal: wp(3),
    paddingBottom: hp(1),
  },
  userContainer: { flexDirection: 'row', alignItems: 'center' },
  userName: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 14,
    color: colors.white.color,
    paddingLeft: wp(2),
  },
  routesContainer: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    flexDirection: 'row',
    backgroundColor: colors.charlestonGrey.color,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 6,
  },
  routes: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 14,
    color: colors.white.color,
    paddingLeft: wp(2),
  },
});
