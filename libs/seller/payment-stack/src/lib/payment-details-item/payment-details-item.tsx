import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, fontConfig, Z_SVGS } from '@zonofi/seller-design-system';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {
  heightPercentageToDPBoundsViewPort as hvp,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';
import { Strings } from '@zonofi/zono-money-helpers';
/* eslint-disable-next-line */
export interface PaymentDetailsItemProps {
  heading: string;
  value: string | undefined;
}

export const PaymentDetailsItem: React.FC<PaymentDetailsItemProps> = ({
  heading,
  value,
}) => {
  const getImage = (heading: string) => {
    switch (heading) {
      case Strings.CUSTOMER_NAME:
        return (
          <Z_SVGS.Avatar
            //@ts-ignore
            width={wvp(26)}
            height={hvp(29)}
            style={styles.icon}
          />
        );
      case Strings.MODE_OF_PAYMENT:
        return (
          <Z_SVGS.RupeeSymbol
            //@ts-ignore
            width={wvp(30)}
            height={hvp(30)}
            style={styles.icon}
          />
        );
      case Strings.CUSTOMER_TRANSACTION_ID:
        return (
          <Z_SVGS.GooglePayIcon
            //@ts-ignore
            width={wvp(31)}
            height={hvp(28)}
            style={styles.icon}
          />
        );
      default:
        return null;
    }
  };

  return (
    <View style={styles.subContainer}>
      {getImage(heading)}
      <View>
        <Text style={styles.heading}>{heading}</Text>
        <Text style={styles.value}>{value}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  heading: {
    ...fontConfig.default.regular,
    fontSize: 14,
    color: colors.manatee.color,
  },
  value: {
    ...fontConfig.default.bold,
    fontSize: 18,
    color: colors.white.color,
  },
  subContainer: {
    flexDirection: 'row',
  },
  icon: {
    marginTop: hp(1),
    marginRight: wp(4),
  },
});

export default PaymentDetailsItem;
