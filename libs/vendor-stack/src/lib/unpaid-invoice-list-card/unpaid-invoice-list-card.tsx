import React from 'react';
import { colors, fontConfig, SvgAsset, SVGS } from '@zonofi/design-system';
import { View, Text, StyleSheet } from 'react-native';
import { Strings } from '@zonofi/helpers';

export interface UnpaidInvoiceListCardProps {}
export const UnpaidInvoiceListCard: React.FC<
  UnpaidInvoiceListCardProps
> = () => {
  return (
    <View>
      <SvgAsset SVGComponent={SVGS.GetStarted} height={25} width={25} />

      <Text style={styles.noPaidInvoicesStyle}>{Strings.NO_UNPAID_INVOICES}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  noPaidInvoicesStyle: {
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    fontSize: 16,
    color: colors.zonoWhite.color,
    textAlign:'center'
  },
});
