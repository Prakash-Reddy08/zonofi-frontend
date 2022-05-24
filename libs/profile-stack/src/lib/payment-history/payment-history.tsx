import { colors, fontConfig, SVGS } from '@zonofi/design-system';
import { Strings } from '@zonofi/helpers';
import React from 'react';

import { View, Text, StyleSheet } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface PaymentHistoryProps {
  distributor: string;
  date: string;
  amount: number;
  paymentStatus: 'successful'|'Failed';
}

export const PaymentHistory: React.FC<PaymentHistoryProps> = ({
  distributor,
  date,
  amount,
  paymentStatus,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.flexRowCenter}>
        <SVGS.ProfileIcon />
        <View style={styles.paymentHistoryContainer}>
          <Text style={styles.distributorName}>{distributor}</Text>
          <Text style={styles.transactionDate}>{date}</Text>
        </View>
      </View>
      <View style={styles.paymentStatusView}>
        <Text style={styles.amount}>
        {paymentStatus === Strings.SUCCESSFUL? '- '+Strings.RUPEE_SIGN : Strings.RUPEE_SIGN} 
          {amount.toFixed(2)}
        </Text>
        <Text
          style={
            paymentStatus === Strings.SUCCESSFUL
              ? [styles.paymentStatus, { color: colors.buttoncolor.green }]
              : [
                  styles.paymentStatus,
                  { color: colors.transactionHistory.failureColor },
                ]
          }
        >
          {paymentStatus}
        </Text>
      </View>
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
    color: colors.zonoWhite.opacity80,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    fontSize: 18,
  },
  transactionDate: { color: colors.zonoWhite.opacity50 },
  amount: {
    color: colors.transactionHistory.color,
    fontFamily: fontConfig.default.RupeeForadianRegular.fontFamily,
    fontWeight: fontConfig.default.RupeeForadianRegular.fontWeight,
    fontSize: 18,
  },
  paymentStatus: {
    fontSize: 14,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
  },
  paymentStatusView: {
    marginTop: hp(0),
    flexDirection: 'column',
    alignItems: 'flex-end',
  },
});
