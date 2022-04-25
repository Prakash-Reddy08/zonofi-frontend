import { colors, fontConfig, SVGS } from '@zonofi/design-system';
import { Strings } from '@zonofi/helpers';
import React from 'react';

import { View, Text, StyleSheet } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface ItemPaymentHistoryProps {
  distributor: string;
  date: string;
  time: string;
  amount: number;
  paymentStatus: 'Successful' | 'Failed';
}

export const ItemPaymentHistory: React.FC<ItemPaymentHistoryProps> = ({
  distributor,
  date,
  time,
  amount,
  paymentStatus,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.flexRowCenter}>
        <SVGS.UserProfileIcon />
        <View style={styles.paymentHistoryContainer}>
          <Text style={styles.distributorName}>{distributor}</Text>
          <Text style={styles.transactionDate}>
            {date},{time}
          </Text>
        </View>
      </View>

      <Text style={styles.amount}>{amount.toFixed(2)}</Text>
      <Text style={styles.successpaymentStatus}>{paymentStatus}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: hp(7),
  },
  flexRowCenter: { flexDirection: 'row', alignItems: 'center' },
  paymentHistoryContainer: { paddingLeft: hp(2) },
  distributorName: {
    color: colors.zonoWhite.color,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    fontSize: 18,
  },
  transactionDate: { color: colors.zonoWhite.color },
  amount: {
    color: colors.zonoWhite.color,
    paddingTop: hp(1),
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    fontSize: 15,
  },
  successpaymentStatus: {
    color: colors.christmasBrightGreen.color,
    fontSize: 14,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
  },
  failurepaymentStatus: {
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    fontSize: 14,
  },
});
