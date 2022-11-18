import { fontConfig, colors } from '@zonofi/seller-design-system';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  heightPercentageToDPBoundsViewPort as hvp,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';
import { ShimmerText } from '@zonofi/field-collection-design-system';
import { ShimmerTextRefObject } from '@zonofi/zono-money-helpers';
import { getFormattedAmount } from '@zonofi/seller-utilities';
/* eslint-disable-next-line */
export interface PaymentSummaryCardDetailsProps {
  ContentLoading?: boolean;
  amount?: number;
  ContentColor?: string;
  heading: string;
}

export const PaymentSummaryCardDetails: React.FC<
  PaymentSummaryCardDetailsProps
> = ({ ContentLoading = false, amount, ContentColor, heading }) => {
  const ContentRef = React.useRef<ShimmerTextRefObject>(null);

  React.useEffect(() => {
    setTimeout(() => {
      if (!ContentLoading) {
        ContentRef.current?.show();
      } else {
        ContentRef.current?.hide();
      }
    }, 800);
  }, [ContentLoading]);
  return (
    <View style={styles.paddingV}>
      <Text style={styles.header}>{heading}</Text>
      <ShimmerText
        ref={ContentRef}
        width={wvp(55)}
        text={getFormattedAmount(amount)}
        textStyle={[styles.content, { color: ContentColor }]}
        numberOfLines={1}
        ellipsizeMode="tail"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  content: {
    ...fontConfig.default.regular,
    fontSize: 15,
    // flexShrink: 1,
    // marginHorizontal: wvp(12),
  },
  paddingV: {
    paddingVertical: hvp(8),
    alignItems: 'center',
    flex: 1,
  },
  header: {
    ...fontConfig.default.regular,
    fontSize: 12,
    color: colors.metallicSilver.color,
  },
});
export default PaymentSummaryCardDetails;
