import { fontConfig } from '@zonofi/design-system';
import { currencyFormat, Strings } from '@zonofi/helpers';
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { colors } from '@zonofi/field-collection-design-system';
import { Divider } from 'react-native-paper';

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
      <View style={styles.center}>
        <Text style={styles.boldText28}>
          {currencyFormat.format(MOCK_AMOUNT)}
        </Text>
        <Text style={styles.lightText14}>{Strings.ENTERED_AMOUNT}</Text>
      </View>
      <Divider style={styles.divider} />
      <View>
        <Text style={styles.boldText}>{Strings.CLEARED_INVOICES}</Text>
        {MOCK_CLEARED_INVOICES.map((invoice, index) => (
          <View key={index} style={styles.invoiceRow}>
            <Text style={styles.lightText}>
              {`Invoices • ${invoice.invoiceNo}`}
            </Text>
            <Text style={styles.lightText}>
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
    paddingHorizontal: wp(5),
    paddingVertical: hp(2),
    borderRadius: 10,
  },
  boldText28: {
    ...fontConfig.default.circularStdBold,
    fontSize: 28,
    color: colors.white.color,
  },
  lightText14: {
    ...fontConfig.default.circularStdMedium,
    fontSize: 14,
    color: colors.white.color,
  },
  divider: {
    backgroundColor: colors.independence.color,
    height: 1,
    marginVertical: hp(1),
  },
  boldText: {
    ...fontConfig.default.circularStdBold,
    fontSize: 14,
    color: colors.white.color,
    paddingVertical: hp(0.5),
  },
  invoiceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  lightText: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 14,
    color: colors.white.color,
    paddingVertical: hp(0.5),
  },
  center: { alignItems: 'center' },
});

export default ClearedInvoicesCard;
