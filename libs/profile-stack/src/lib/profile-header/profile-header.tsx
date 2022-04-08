import { colors, fontConfig, SvgAsset, SVGS } from '@zonofi/design-system';
import { Strings } from '@zonofi/helpers';
import { getUserData, store } from '@zonofi/store';
import React from 'react';

import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

/* eslint-disable-next-line */
export interface ProfileHeaderProps {
  navigation: any;
}

export const ProfileHeader: React.FC<ProfileHeaderProps> = ({ navigation }) => {
  const userName = getUserData(store.getState()).firstName;
  const DUMMY_AMMOUNT = 5000;
  return (
    <LinearGradient
      colors={[
        colors.blackLinearGradient.secondcolor,
        colors.blackLinearGradient.firstcolor,
      ]}
      style={styles.container}
    >
      <TouchableOpacity
        onPress={() => {
          navigation.openDrawer();
        }}
        style={styles.user}
      >
        <SvgAsset SVGComponent={SVGS.UserIcon} height={28} width={28} />
        <Text style={[styles.fontStyle]}>{userName}</Text>
      </TouchableOpacity>
      <Text style={styles.zonofi}>{Strings.ZONOFI.toLocaleUpperCase()}</Text>
      {/*To be changed to zcoin logo*/}
      <TouchableOpacity style={styles.walletAmount}>
        <SVGS.WalletIcon height={15} width={15} />
        <Text style={styles.fontStyle}>{DUMMY_AMMOUNT}</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  fontStyle: {
    fontSize: 14,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    color: colors.zonoWhite.color,
    alignSelf: 'center',
    paddingLeft: 10,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  user: { flexDirection: 'row', alignItems: 'center' },
  zonofi: {
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    fontSize: 13,
    color: colors.zonoWhite.color,
  },
  walletAmount: {
    flexDirection: 'row',
    padding: 8,
    backgroundColor: colors.zCoinsBackground.color,
    borderRadius: 8,
  },
});
