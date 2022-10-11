import { colors, fontConfig } from '@zonofi/seller-design-system';
import { Strings } from '@zonofi/seller-utilities';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Divider } from 'react-native-paper';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import moment from 'moment';

/* eslint-disable-next-line */
export interface CustomerInfoCardProps {
  showOutstanding?: boolean;
}
export const CustomerInfoCard: React.FC<CustomerInfoCardProps> = ({
  showOutstanding = false,
}) => {
  const MOCK_DATA = {
    name: 'Sri Karilali Amman Agency',
    invoiceNumber: '123678222',
    date: moment(),
    amount: 25345,
    outstanding: 52900,
  };
  return (
    <View>
      <View style={styles.detailsContainer}>
        <Text style={styles.regularText18}>{MOCK_DATA.name}</Text>
        <Divider style={styles.divider} />
        <View style={styles.invoiceInfoContainer}>
          <View>
            <Text
              style={styles.boldText16}
            >{`${Strings.INVOICE_NUMBER} • ${MOCK_DATA.invoiceNumber}`}</Text>
            <Text style={styles.regularText14}>
              {moment(MOCK_DATA.date).format('Do MMM YYYY')}
            </Text>
          </View>
          <View style={styles.paddingV}>
            <Text style={styles.boldText18}>
              {`${Strings.AMOUNT_RUPPES.replace(
                'X',
                MOCK_DATA.amount.toLocaleString()
              )}`}
            </Text>
          </View>
        </View>
      </View>
      {showOutstanding && (
        <View style={styles.outstandingContainer}>
          <Text style={styles.boldText14Green}>
            {Strings.TOTAL_OUTSTANDING}
          </Text>
          <Text style={styles.boldText14Green}>
            {`${Strings.AMOUNT_RUPPES.replace(
              'X',
              MOCK_DATA.outstanding.toLocaleString()
            )}`}
          </Text>
        </View>
      )}
    </View>
  );
};
const styles = StyleSheet.create({
  detailsContainer: {
    backgroundColor: colors.darkGunmetal.primary,
    paddingHorizontal: wp(3),
    marginHorizontal: wp(-3),
    paddingVertical: hp(2),
  },
  regularText18: {
    ...fontConfig.default.regular,
    fontSize: 18,
    color: colors.white.color,
  },
  divider: {
    backgroundColor: colors.manatee.color,
    height: 1,
    marginVertical: hp(2),
  },
  invoiceInfoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  boldText16: {
    ...fontConfig.default.medium,
    fontSize: 16,
    color: colors.white.color,
    lineHeight: 18,
  },
  regularText14: {
    ...fontConfig.default.regular,
    fontSize: 14,
    color: colors.white.color,
    lineHeight: 18,
  },
  paddingV: { paddingVertical: hp(0.5) },
  boldText18: {
    ...fontConfig.default.bold,
    fontSize: 18,
    color: colors.white.color,
  },
  outstandingContainer: {
    backgroundColor: colors.japaneseIndigo.color,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: hp(1),
    paddingVertical: hp(2),
    paddingHorizontal: wp(3),
    borderRadius: 4,
  },
  boldText14Green: {
    ...fontConfig.default.semiBold,
    fontSize: 14,
    color: colors.munsellGreen.primary,
  },
});
export default CustomerInfoCard;
