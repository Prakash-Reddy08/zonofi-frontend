import { ShimmerText } from '@zonofi/shared';
import { colors, fontConfig } from '@zonofi/seller-design-system';
import { widthPercentageToDPBoundsViewPort as wvp } from '@zonofi/shared';
import { ShimmerTextRefObject } from '@zonofi/zono-money-helpers';
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface CollectionItemDetailsProps {
  heading: string;
  value: string;
  isLoading?: boolean;
}

export const CollectionItemDetails: React.FC<CollectionItemDetailsProps> = ({
  heading,
  value,
  isLoading = false,
}) => {
  const ref = React.useRef<ShimmerTextRefObject>(null);

  React.useEffect(() => {
    setTimeout(() => {
      if (!isLoading) {
        ref.current?.show();
      } else {
        ref.current?.hide();
      }
    }, 800);
  }, [isLoading]);
  return (
    <View style={styles.container}>
      <Text style={styles.regularText}>{heading.toLocaleUpperCase()}</Text>
      {/* <ShimmerText
        ref={ref}
        text={value}
        textStyle={styles.bold14Text}
        shimmerStyle={styles.shimmer10}
      /> */}
      <Text style={styles.bold14Text}>{value}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: wvp(5),
  },
  regularText: {
    ...fontConfig.default.medium,
    fontSize: 10,
    color: colors.metallicSilver.color,
    letterSpacing: 1,
  },
  bold14Text: {
    ...fontConfig.default.regular,
    fontSize: 14,
    color: colors.white.color,
    textAlign: 'center',
  },
  shimmer10: {
    width: wvp(60),
    marginVertical: hp(0.5),
  },
});

export default CollectionItemDetails;
