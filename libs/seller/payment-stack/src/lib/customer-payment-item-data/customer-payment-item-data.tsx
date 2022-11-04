import { colors, fontConfig } from '@zonofi/seller-design-system';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { ShimmerTextRefObject } from '@zonofi/zono-money-helpers';
import { ShimmerText } from '@zonofi/field-collection-design-system';

/* eslint-disable-next-line */
export interface CustomerPaymentItemDataProps {
  heading: string;
  value: string;
  isLoading: boolean;
}

export const CustomerPaymentItemData: React.FC<
  CustomerPaymentItemDataProps
> = ({ heading, value, isLoading = false }) => {
  const ref1 = React.useRef<ShimmerTextRefObject>(null);
  const ref2 = React.useRef<ShimmerTextRefObject>(null);

  React.useEffect(() => {
    setTimeout(() => {
      if (!isLoading) {
        ref1.current?.show();
        ref2.current?.show();
      } else {
        ref1.current?.hide();
        ref2.current?.hide();
      }
    }, 1200);
  }, [isLoading]);

  return (
    <View>
      <ShimmerText
        ref={ref1}
        text={heading.toLocaleUpperCase()}
        textStyle={styles.heading}
        shimmerStyle={styles.shimmer20}
      />
      <ShimmerText
        ref={ref2}
        text={value}
        textStyle={styles.value}
        shimmerStyle={styles.shimmer20}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  shimmer20: {
    width: wp(20),
    marginVertical: hp(0.5),
  },
  heading: {
    ...fontConfig.default.medium,
    color: colors.metallicSilver.primaryShade,
    fontSize: 10,
    letterSpacing: 1,
  },
  value: {
    ...fontConfig.default.regular,
    color: colors.white.color,
    fontSize: 14,
  },
});

export default CustomerPaymentItemData;
