import { fontConfig } from '@zonofi/design-system';
import { currencyFormat, Strings } from '@zonofi/helpers';
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { colors } from '@zonofi/field-collection-design-system';

/* eslint-disable-next-line */
export interface ClearedInvoicesCardProps {}

// eslint-disable-next-line no-empty-pattern
export const ClearedInvoicesCard: React.FC<ClearedInvoicesCardProps> = ({}) => {
  const MOCK_AMOUNT = 5000;
  const MOCK_CLEARED_INVOICES = [
    { invoiceNo: '11134567', amount: 4000 },
    { invoiceNo: '11134567', amount: 1000 },
  ];
  return (
    <View style={styles.container}>
      <Text style={styles.amountFont}>
        {currencyFormat.format(MOCK_AMOUNT)}
      </Text>
      <Text style={styles.enteredFont}>{Strings.ENTERED_AMOUNT}</Text>
      <View style={styles.HDivider} />
      <View>
        <Text style={styles.boldFont}>{Strings.CLEARED_INVOICES}</Text>
        {MOCK_CLEARED_INVOICES.map((invoice, index) => (
          <View key={index} style={styles.invoiceRow}>
            <Text style={styles.regularFont}>
              {`Invoices • ${invoice.invoiceNo}`}
            </Text>
            <Text style={styles.regularFont}>
              {currencyFormat.format(invoice.amount)}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.charlestonGrey.color,
    width: wp(90),
    paddingHorizontal: wp(3),
    paddingVertical: hp(3),
    borderRadius: 10,
    alignItems: 'center',
    marginVertical: hp(1),
  },
  amountFont: {
    ...fontConfig.default.circularStdBold,
    fontSize: 28,
    color: colors.white.color,
  },
  enteredFont: {
    ...fontConfig.default.circularStdMedium,
    fontSize: 14,
    color: colors.white.color,
  },
  HDivider: {
    backgroundColor: colors.riverBedGrey.color,
    height: 1,
    width: '100%',
    marginVertical: hp(2),
  },
  boldFont: {
    ...fontConfig.default.circularStdBold,
    fontSize: 14,
    color: colors.white.color,
    paddingVertical: hp(0.5),
  },
  invoiceRow: {
    flexDirection: 'row',
    width: wp(80),
    justifyContent: 'space-between',
  },
  regularFont: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 14,
    color: colors.white.color,
    paddingVertical: hp(0.5),
  },
});

export default ClearedInvoicesCard;
