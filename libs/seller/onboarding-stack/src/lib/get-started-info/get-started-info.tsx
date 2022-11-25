import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { fontConfig, colors, Strings } from '@zonofi/shared';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { Z_SVGS } from '@zonofi/seller-design-system';
/* eslint-disable-next-line */
export interface GetStartedInfoProps {}

export const GetStartedInfo: React.FC<GetStartedInfoProps> = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>{Strings.ZONOMONEY}</Text>
      <Text style={styles.description}>{Strings.ZONO_INTRO}</Text>
      <View style={styles.featuresContainer}>
        <View style={styles.row}>
          <Z_SVGS.SendPayment />
          <Text style={styles.feature}>{Strings.SEND_PAYMENT}</Text>
        </View>
        <View style={styles.row}>
          <Z_SVGS.PaymentMethods />
          <Text style={styles.feature}>
            {Strings.COLLECT_PAYMENT_DIGITALLY}
          </Text>
        </View>
        <View style={styles.row}>
          <Z_SVGS.Reward />
          <Text style={styles.feature}>{Strings.REWARDS_FOR_CUSTOMERS}</Text>
        </View>
        <View style={styles.row}>
          <Z_SVGS.Reconcile />
          <Text style={styles.feature}>{Strings.RECONCILE}</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    paddingHorizontal: wp(2),
  },
  heading: {
    ...fontConfig.default.bold,
    color: colors.white.color,
    fontSize: 20,
    marginVertical: hp(1),
  },
  description: {
    ...fontConfig.default.regular,
    fontSize: 12,
    color: colors.white.color,
    textAlign: 'center',
    letterSpacing: 0.24,
  },
  featuresContainer: {
    paddingHorizontal: wp(5),
    marginVertical: hp(5),
    width: wp(80),
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: hp(1),
    alignItems: 'center',
  },
  feature: {
    ...fontConfig.default.medium,
    color: colors.white.color,
    fontSize: 14,
    width: wp(50),
  },
});

export default GetStartedInfo;
