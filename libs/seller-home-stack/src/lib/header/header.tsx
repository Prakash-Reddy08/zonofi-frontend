/* eslint-disable-next-line */
import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { Strings } from '@zonofi/helpers';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { colors, fontConfig } from '@zonofi/seller-app-design-system';
import { AvatarIcon } from '@zonofi/seller-app-design-system';
export interface HeaderProps {
  name: string;
}

export const Header: React.FC<HeaderProps> = ({ name }) => {
  return (
    <View style={styles.container}>
      <AvatarIcon title={name} />
      <Text style={styles.name}>{name}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.richBlack.color,
    height: hp(8.5),
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: wp(3),
  },
  name: {
    color: colors.white.color,
    fontSize: 26,
    fontFamily: fontConfig.default.regular.fontFamily,
  },
});
