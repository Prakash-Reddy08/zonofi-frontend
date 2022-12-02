import { Z_SVGS } from '@zonofi/seller-design-system';
import { getPrincipalInvite } from '@zonofi/seller-rtk-store';
import { useAppSelector } from '@zonofi/seller-utilities';
import { colors, fontConfig, Strings } from '@zonofi/shared';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface PrincipalConnectionIntroProps {}

export const PrincipalConnectionIntro: React.FC<
  PrincipalConnectionIntroProps
> = () => {
  const inviteDetails =
    useAppSelector(getPrincipalInvite)[0]?.senderWorkspace?.spaceName;
  return (
    <View style={{ alignItems: 'center' }}>
      <View style={styles.section}>
        <Z_SVGS.Link />
        <Text style={styles.greyText}>{Strings.YOU_ARE_CONNECTED}</Text>
        <Text style={styles.boldText}>{inviteDetails}</Text>
      </View>
      <View>
        <Text style={styles.regularText}>
          <Icon name="circle" type="material" color={colors.white.color} />
          {`  ${Strings.REAL_TIME_ORDERS}`}
        </Text>
        <Text style={styles.regularText}>
          <Icon name="circle" type="material" color={colors.white.color} />
          {`  ${Strings.LEDGER_VISIBILITY}`}
        </Text>
        <Text style={styles.regularText}>
          <Icon name="circle" type="material" color={colors.white.color} />
          {`  ${Strings.COLLABORATE_WITH_PRINCIPAL}`}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  boldText: {
    color: colors.white.color,
    ...fontConfig.default.semiBold,
    fontSize: 23,
    textAlign: 'center',
  },
  regularText: {
    ...fontConfig.default.medium,
    fontSize: 18,
    color: colors.white.color,
    marginVertical: hp(2),
  },
  lightText: {
    ...fontConfig.default.condensedRegular,
    fontSize: 14,
    color: colors.manatee.color,
    textAlign: 'center',
  },
  section: {
    paddingVertical: hp(3),
    paddingHorizontal: wp(5),
    alignItems: 'center',
  },
  greyText: {
    ...fontConfig.default.condensedRegular,
    fontSize: 20,
    color: colors.manatee.color,
  },
});

export default PrincipalConnectionIntro;
