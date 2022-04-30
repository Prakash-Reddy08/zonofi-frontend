import React from 'react';
import { colors, fontConfig, SvgAsset, SVGS } from '@zonofi/design-system';
import { View, Text, StyleSheet } from 'react-native';
import { Strings } from '@zonofi/helpers';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

export interface UnpaidInvoiceListCardProps {}
export const UnpaidInvoiceListCard: React.FC<
  UnpaidInvoiceListCardProps
> = () => {
  return (
    <View style={styles.container}>
      <SvgAsset SVGComponent={SVGS.GetStarted} height={hp(30)} width={wp(45)} />

      <Text style={styles.noPaidInvoicesStyle}>
        {Strings.NO_UNPAID_INVOICES}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: hp(100),
    marginBottom: hp(8),
  },
  noPaidInvoicesStyle: {
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    fontSize: 16,
    color: colors.zonoWhite.color,
    textAlign: 'center',
    width: wp(60),
  },
});
