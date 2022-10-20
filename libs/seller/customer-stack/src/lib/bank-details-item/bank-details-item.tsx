import { fontConfig, Z_SVGS } from '@zonofi/seller-design-system';
import { colors } from '@zonofi/seller-design-system';
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import _ from 'lodash';
import { ShimmerTextRefObject } from '@zonofi/zono-money-helpers';
import { ShimmerText } from '@zonofi/field-collection-design-system';
import Clipboard from '@react-native-clipboard/clipboard';
import {
  heightPercentageToDPBoundsViewPort as hvp,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';
/* eslint-disable-next-line */
export interface BankDetailsItemProps {
  heading: string;
  value: string;
  allowCopy?: boolean;
}

export const BankDetailsItem: React.FC<BankDetailsItemProps> = ({
  heading,
  value,
  allowCopy,
}) => {
  const ref1 = React.useRef<ShimmerTextRefObject>(null);
  React.useEffect(() => {
    setTimeout(() => {
      ref1.current?.show();
    }, 800);
  }, []);
  const handlePaymentIDCopy = () => {
    Clipboard.setString(value);
  };

  if (allowCopy) {
    return (
      <View>
        <Text style={styles.heading}>{heading}</Text>
        <View style={styles.iconContainer}>
          <ShimmerText
            ref={ref1}
            textStyle={styles.shimmerText}
            text={value}
            width={wp(20)}
            shimmerStyle={styles.marginV}
          />
          <TouchableOpacity
            onPress={() => {
              handlePaymentIDCopy();
            }}
          >
            <Z_SVGS.Copy
              //@ts-ignore
              width={wvp(11)}
              height={hvp(14)}
              style={styles.icon}
            />
          </TouchableOpacity>
        </View>
      </View>
    );
  } else {
    return (
      <View style={styles.details}>
        <Text style={styles.heading}>{heading}</Text>
        <ShimmerText
          ref={ref1}
          textStyle={styles.shimmerText}
          text={value}
          width={wp(20)}
          shimmerStyle={styles.marginV}
        />
      </View>
    );
  }
};

const styles = StyleSheet.create({
  heading: {
    ...fontConfig.default.regular,
    color: colors.manatee.color,
    fontSize: 12,
  },
  details: { paddingVertical: wp(5) },
  shimmerText: {
    ...fontConfig.default.regular,
    color: colors.white.color,
    fontSize: 14,
  },
  iconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    marginLeft: wp(2),
  },
  marginV: {
    marginVertical: hp(0.5),
  },
});
