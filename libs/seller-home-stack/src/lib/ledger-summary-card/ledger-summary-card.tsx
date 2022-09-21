/* eslint-disable-next-line */
import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { Strings } from '@zonofi/helpers';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { colors, fontConfig } from '@zonofi/seller-app-design-system';
export interface LedgerSummaryCardProps {}

export const LedgerSummaryCard: React.FC<LedgerSummaryCardProps> = ({}) => {
  return (
    <View style={[styles.container, styles.alignment]}>
      <View style={styles.row}>
        <View style={styles.alignment}>
          <Text style={styles.heading}>{Strings.OPENING_BALANCE}</Text>
          <Text style={styles.Balance}>₹2,874.45</Text>
        </View>
        <View style={styles.verticleLine} />
        <View style={styles.alignment}>
          <Text style={styles.heading}>{Strings.TO_PAY}</Text>
          <Text style={styles.Balance}>₹2,874.45</Text>
        </View>
      </View>
      <View style={styles.row}>
        <View style={[styles.alignment, styles.margin]}>
          <Text style={styles.heading}>{Strings.CREDITED}</Text>
          <Text style={styles.creditAmount}>₹2,874.45</Text>
        </View>
        <View style={styles.verticleLine} />
        <View style={styles.alignment}>
          <Text style={styles.heading}>{Strings.DEBITED}</Text>
          <Text style={styles.debitAmount}>₹2,874.45</Text>
        </View>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  verticleLine: {
    height: hp(4.5),
    width: 1.5,
    backgroundColor: colors.metallicSilver.opacity20,
    marginHorizontal: wp(11),
    marginTop: hp(1),
  },
  heading: {
    fontSize: 12,
    color: colors.metallicSilver.color,
    marginBottom: 8,
    ...fontConfig.default.regular,
  },
  Balance: {
    fontSize: 18,
    color: colors.white.color,
    textAlign: 'center',
    lineHeight: 18,
    textAlignVertical: 'top',
    ...fontConfig.default.bold,
  },
  creditAmount: {
    fontSize: 18,
    color: colors.crayolaGreen.color,
    textAlign: 'center',
    lineHeight: 18,
    textAlignVertical: 'top',
    ...fontConfig.default.bold,
  },
  debitAmount: {
    fontSize: 18,
    color: colors.venetianRed.color,
    textAlign: 'center',
    lineHeight: 18,
    textAlignVertical: 'top',
    ...fontConfig.default.bold,
  },
  container: {
    backgroundColor: colors.backgroundLinearGradient.firstColor,
    borderRadius: 6,
    flex: 1,
    justifyContent: 'space-between',
    paddingVertical: hp(3),
    alignContent: 'center',
    marginVertical: hp(1.5),
  },
  alignment: { alignItems: 'center' },
  row: { flexDirection: 'row' },
  margin: { marginRight: wp(2.5) },
});
