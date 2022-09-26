import { colors, fontConfig, SVGS } from '@zonofi/zono-money-design-system';
import { Strings } from '@zonofi/zono-money-helpers';
import React from 'react';

import { View, Text, StyleSheet } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface ItemCashbackLedgerTransactionProps {
  date: string;
  amount: number;
}

export const ItemCashbackLedgerTransaction: React.FC<
  ItemCashbackLedgerTransactionProps
> = ({ date, amount }) => {
  return (
    <View style={styles.container}>
      <View style={styles.flexRowCenter}>
        <SVGS.CreditedArrowTransaction />
        <View style={styles.cashbackContainer}>
          <Text style={styles.cashback}>{Strings.CASHBACK_ON_PAYMENT}</Text>
          <Text style={styles.transactionDate}>{date}</Text>
        </View>
      </View>

      <Text style={styles.amount}>{Number(amount).toFixed(2)}</Text>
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
  cashbackContainer: { paddingLeft: hp(2) },
  cashback: {
    color: colors.zonoWhite.color,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    fontSize: 15,
  },
  transactionDate: { color: colors.zonoWhite.color },
  amount: {
    color: colors.zonoWhite.color,
    paddingTop: hp(1),
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    fontSize: 15,
  },
});
