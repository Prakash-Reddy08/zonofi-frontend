import { colors, fontConfig, SVGS } from '@zonofi/zono-money-design-system';
import { Strings } from '@zonofi/zono-money-helpers';
import React from 'react';

import { View, Text, StyleSheet } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface ItemZcoinTransactionsLedgerProps {
  actionType: string;
  date: string;
  amount: number;
}

enum TransactionType {
  Debit = 'debit',
  Credit = 'credit',
}

export const ItemZcoinTransactionsLedger: React.FC<
  ItemZcoinTransactionsLedgerProps
> = ({ actionType, date, amount }) => {
  const getSVGTransactionArrow = (type: string) => {
    switch (type) {
      case TransactionType.Credit:
        return <SVGS.CreditedArrowTransaction />;
      case TransactionType.Debit:
        return <SVGS.DebitedArrowTransaction />;
      default:
        return <SVGS.DebitedArrowTransaction />;
    }
  };

  const getOperatorString = (type: string) => {
    switch (type) {
      case TransactionType.Credit:
        return '+';
      case TransactionType.Debit:
        return '-';
      default:
        return '+';
    }
  };
  return (
    <View style={styles.container}>
      <View style={styles.flexRowCenter}>
        {getSVGTransactionArrow(actionType)}
        <View style={styles.zcoinContainer}>
          <Text style={styles.zcoins}>{Strings.ZCOIN_LEDGER}</Text>
          <Text style={styles.transactionDate}>{date}</Text>
        </View>
      </View>

      <Text style={styles.amount}>
        {`${getOperatorString(actionType)} ${amount.toFixed(2)}`}
      </Text>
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
  zcoinContainer: { paddingLeft: hp(2) },
  zcoins: {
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
