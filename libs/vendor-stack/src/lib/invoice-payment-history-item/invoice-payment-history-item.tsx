import { colors, fontConfig, SvgAsset, SVGS } from '@zonofi/design-system';
import {
  currencyFormat,
  formatDate,
  getZcoins,
  Strings,
} from '@zonofi/helpers';
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface InvoicePaymentHistoryItemProps {
  transactionId: string;
  paidDate: string;
  mode: string;
  amountPaid: number;
  amountCleared: number;
}

export const InvoicePaymentHistoryItem: React.FC<
  InvoicePaymentHistoryItemProps
> = ({ transactionId, paidDate, mode, amountPaid, amountCleared }) => {
  return (
    <>
      <View style={styles.itemStyle}>
        <View>
          <Text style={styles.transactionStyle}>
            {`${Strings.TRANSACTION_ID}: ${transactionId}`}
          </Text>
          <Text style={styles.paidStyle}>
            {`${Strings.PAID_DATE}: ${formatDate(paidDate)}`}
          </Text>
          <Text style={styles.paidStyle}>{`${Strings.PAY_MODE}: ${mode}`}</Text>
        </View>
        <View>
          <Text style={styles.amountStyle}>
            {currencyFormat.format(amountPaid)}
          </Text>
          <View style={styles.zcoinsAlignment}>
            <SvgAsset SVGComponent={SVGS.ZonoCoin} height={14} width={14} />
            <Text style={styles.zcoinsStyle}>{getZcoins(amountPaid)}</Text>
          </View>
          <Text style={styles.clearedStyle}>
            {currencyFormat.format(amountCleared)} {Strings.CLEARED}
          </Text>
        </View>
      </View>
      <View style={styles.HDivider} />
    </>
  );
};

export default InvoicePaymentHistoryItem;

const styles = StyleSheet.create({
  itemStyle: {
    flexDirection: 'row',
    paddingVertical: hp('1%'),
    justifyContent: 'space-between',
  },
  transactionStyle: {
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    fontSize: 14,
    color: colors.zonoWhite.opacity80,
    paddingRight: wp('2%'),
  },
  paidStyle: {
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    fontSize: 14,
    color: colors.zonoGrey.color2,
    paddingRight: wp('2%'),
  },
  amountStyle: {
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    fontSize: 16,
    color: colors.zonoWhite.opacity80,
    textAlign: 'right',
  },
  zcoinsAlignment: { flexDirection: 'row', justifyContent: 'flex-end' },
  zcoinsStyle: {
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    fontSize: 14,
    color: colors.zonoWhite.opacity60,
    textAlign: 'right',
  },
  clearedStyle: {
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    fontSize: 14,
    color: colors.zonoWhite.color,
    textAlign: 'right',
  },
  HDivider: {
    backgroundColor: colors.zonoWhite.opacity5,
    width: '100%',
    marginVertical: hp('1%'),
    height: 1,
  },
});
