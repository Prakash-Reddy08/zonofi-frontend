import { Strings } from '@zonofi/seller-utilities';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, fontConfig } from '@zonofi/seller-design-system';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface OutstandingCardProps {}

export const OutstandingCard: React.FC<OutstandingCardProps> = () => {
  const outstanding = 52900;
  const formattedOutstanding = Strings.AMOUNT_RUPPES.replace(
    'X',
    outstanding.toLocaleString()
  );

  return (
    <View style={styles.outstandingContainer}>
      <Text style={styles.boldText}>{Strings.TOTAL_OUTSTANDING}</Text>
      <Text style={styles.boldText}>{formattedOutstanding}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  outstandingContainer: {
    backgroundColor: colors.japaneseIndigo.primary,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: hp(1),
    paddingVertical: hp(2),
    paddingHorizontal: wp(3),
    borderRadius: 4,
  },
  boldText: {
    ...fontConfig.default.semiBold,
    fontSize: 14,
    color: colors.munsellGreen.primary,
  },
});

export default OutstandingCard;
