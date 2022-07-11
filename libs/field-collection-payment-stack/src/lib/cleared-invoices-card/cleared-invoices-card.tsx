import { fontConfig } from '@zonofi/design-system';
import { currencyFormat, Strings, useAppSelector } from '@zonofi/helpers';
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { colors } from '@zonofi/field-collection-design-system';
import { Divider } from 'react-native-paper';
import { getUnpaidInvoiceItemArray } from '@zonofi/store';
import _ from 'lodash';
import { FlatList } from 'react-native-gesture-handler';

/* eslint-disable-next-line */
export interface ClearedInvoicesCardProps {}

// eslint-disable-next-line no-empty-pattern
export const ClearedInvoicesCard: React.FC<ClearedInvoicesCardProps> = ({}) => {
  const clearedInvoices = useAppSelector(getUnpaidInvoiceItemArray);

  const totalAmount = !_.isEmpty(clearedInvoices)
    ? clearedInvoices.map((val) => val.invoiceAmount).reduce((p, c) => p + c)
    : 0;
  return (
    <View style={styles.container}>
      <View style={styles.center}>
        <Text style={styles.boldText28}>
          {currencyFormat.format(totalAmount)}
        </Text>
        <Text style={styles.lightText14}>{Strings.ENTERED_AMOUNT}</Text>
      </View>
      <Divider style={styles.divider} />
      <View style={{ flex: 1 }}>
        <Text style={styles.boldText}>{Strings.CLEARED_INVOICES}</Text>
        {clearedInvoices.map((item, index) => (
          <View key={index} style={styles.invoiceRow}>
            <Text style={styles.lightText}>
              {`Invoices • ${item.docNumber}`}
            </Text>
            <Text style={styles.lightText}>
              {currencyFormat.format(item.invoiceAmount)}
            </Text>
          </View>
        ))}
        {/* <FlatList
          data={clearedInvoices}
          showsVerticalScrollIndicator
          indicatorStyle="white"
          renderItem={({ item, index }) => {
            return (
              <View key={index} style={styles.invoiceRow}>
                <Text style={styles.lightText}>
                  {`Invoices • ${item.docNumber}`}
                </Text>
                <Text style={styles.lightText}>
                  {currencyFormat.format(item.invoiceAmount)}
                </Text>
              </View>
            );
          }}
        /> */}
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
    flex: 1,
    marginBottom: wp(2),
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
