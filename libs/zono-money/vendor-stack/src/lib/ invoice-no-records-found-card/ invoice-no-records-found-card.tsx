import React, { useEffect, useState } from 'react';
import {
  colors,
  fontConfig,
  LoadingSpinner,
  SvgAsset,
  SVGS,
} from '@zonofi/zono-money-design-system';
import { View, Text, StyleSheet } from 'react-native';
import { Strings } from '@zonofi/zono-money-helpers';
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
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  }, []);

  return (
    <View style={styles.container}>
      {isLoading ? (
        <LoadingSpinner />
      ) : (
        <>
          <SvgAsset
            SVGComponent={SVGS.GetStarted}
            height={hp(30)}
            width={wp(45)}
          />
          <Text style={styles.invoiceNoRecordsFoundStyle}>
            {type && Strings.NO_INVOICES_MSG.replace('x', type)}
          </Text>
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: hp(40),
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
