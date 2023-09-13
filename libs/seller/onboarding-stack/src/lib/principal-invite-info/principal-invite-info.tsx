import { Z_SVGS } from '@zonofi/seller-design-system';
import { getPrincipalInvite } from '@zonofi/seller-rtk-store';
import { useAppSelector } from '@zonofi/seller-utilities';
import { colors, fontConfig, Strings } from '@zonofi/shared';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface PrincipalInviteInfoProps {}

export const PrincipalInviteInfo: React.FC<PrincipalInviteInfoProps> = () => {
  const inviteDetails = useAppSelector(getPrincipalInvite)[0];
  return (
    <View style={styles.container}>
      <View style={{ paddingBottom: hp(2) }}>
        <Z_SVGS.WhiteTick />
      </View>
      <View style={{ alignItems: 'center', justifyContent: 'center' }}>
        <Text style={styles.boldText}>
          {Strings.WELCOME_PRINCIPAL.replace(
            'X',
            inviteDetails?.customerDetails?.companyName
          )}
        </Text>
        <Text style={styles.lightText}>
          {Strings.JOIN_DIGITAL_DISTRIBUTION_NETWORK.replace(
            'X',
            inviteDetails?.senderWorkspace?.spaceName
          )}
        </Text>
      </View>
      <View style={styles.featuresContainer}>
        <View style={styles.row}>
          <Z_SVGS.PrincipalChannels />
          <View style={styles.marginL}>
            <Text style={styles.feature}>{Strings.PRINCIPAL_CHANNELS}</Text>
            <Text style={styles.description}>
              {Strings.PRINCIPAL_CHANNELS_DESC}
            </Text>
          </View>
        </View>
        <View style={styles.row}>
          <Z_SVGS.Collaborate />
          <View style={styles.marginL}>
            <Text style={styles.feature}>{Strings.COLLABORATE}</Text>
            <Text style={styles.description}>{Strings.COLLABORATE_DESC}</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { alignItems: 'center', justifyContent: 'space-evenly', flex: 1 },
  boldText: {
    ...fontConfig.default.semiBold,
    fontSize: 24,
    color: colors.white.color,
    lineHeight: 34,
    letterSpacing: 0.48,
  },
  lightText: {
    ...fontConfig.default.firaSansBook,
    fontSize: 17,
    color: colors.cultured.color,
    textAlign: 'center',
    letterSpacing: 0.34,
    lineHeight: 23,
    width: wp(75),
  },
  description: {
    ...fontConfig.default.regular,
    fontSize: 14,
    color: colors.manatee.color,
    width: wp(65),
  },
  featuresContainer: {
    marginVertical: hp(5),
    flex: 1,
    justifyContent: 'space-around',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: hp(1),
    alignItems: 'center',
  },
  feature: {
    ...fontConfig.default.semiBold,
    color: colors.white.color,
    fontSize: 14,
    width: wp(50),
  },
  marginL: { marginLeft: wp(5) },
});

export default PrincipalInviteInfo;
