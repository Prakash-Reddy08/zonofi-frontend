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
        <Text style={styles.Heading}>{heading}</Text>
        <View style={styles.iconContainer}>
          <ShimmerText
            ref={ref1}
            textStyle={styles.shimmerText}
            text={value}
            width={wp(20)}
            shimmerStyle={styles.marginV}
          ></ShimmerText>
          <TouchableOpacity
            onPress={() => {
              handlePaymentIDCopy();
            }}
          >
            <Z_SVGS.Copy
              //@ts-ignore
              width={11}
              height={14}
              style={styles.icon}
            />
          </TouchableOpacity>
        </View>
      </View>
    );
  } else {
    return (
      <View style={styles.details}>
        <Text style={styles.Heading}>{heading}</Text>
        <ShimmerText
          ref={ref1}
          textStyle={styles.shimmerText}
          text={value}
          width={wp(20)}
          shimmerStyle={styles.marginV}
        ></ShimmerText>
      </View>
    );
  }
};

const styles = StyleSheet.create({
  Heading: {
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
