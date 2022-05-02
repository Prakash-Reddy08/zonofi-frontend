import React from 'react';
import { colors, fontConfig, SvgAsset, SVGS } from '@zonofi/design-system';
import { View, Text, StyleSheet } from 'react-native';
import { Strings } from '@zonofi/helpers';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

export interface InvoiceNoRecordsFoundCardProps {
  type?: string;
}
export const InvoiceNoRecordsFoundCard: React.FC<
  InvoiceNoRecordsFoundCardProps
> = ({ type }) => {
  return (
    <View style={styles.container}>
      <SvgAsset SVGComponent={SVGS.GetStarted} height={hp(30)} width={wp(45)} />

      <Text style={styles.invoiceNoRecordsFoundStyle}>
        {type && Strings.NO_INVOICES_MSG.replace('x', type)}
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
  invoiceNoRecordsFoundStyle: {
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    fontSize: 16,
    color: colors.zonoWhite.color,
    textAlign: 'center',
    width: wp(60),
  },
});
