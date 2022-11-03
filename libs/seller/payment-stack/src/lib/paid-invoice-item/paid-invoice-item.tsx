import {
  colors,
  ShimmerText,
  ShimmerView,
} from '@zonofi/field-collection-design-system';
import {
  ShimmerRefObject,
  ShimmerTextRefObject,
  Strings,
} from '@zonofi/zono-money-helpers';
import moment from 'moment';
import React, { memo } from 'react';

import {
  View,
  TouchableOpacity,
  StyleSheet,
  StyleProp,
  TextStyle,
} from 'react-native';
import Icon from 'react-native-easy-icon';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import _ from 'lodash';
import { getFormattedAmount, getFormattedDate } from '@zonofi/seller-utilities';
import { fontConfig } from '@zonofi/seller-design-system';
import {
  heightPercentageToDPBoundsViewPort as hvp,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';

/* eslint-disable-next-line */
export interface PaidInvoiceItemProps {
  date: string;
  amount: number;
  invoiceNumber: string;
  isLoading?: boolean;
}

export const PaidInvoiceItem: React.FC<PaidInvoiceItemProps> = ({
  amount,
  invoiceNumber,
  date,
  isLoading = false,
}) => {
  const ref1 = React.useRef<ShimmerTextRefObject>(null);
  const ref2 = React.useRef<ShimmerTextRefObject>(null);
  const ref4 = React.useRef<ShimmerTextRefObject>(null);

  React.useEffect(() => {
    setTimeout(() => {
      if (!isLoading) {
        ref1.current?.show();
        ref2.current?.show();
        ref4.current?.show();
      } else {
        ref1.current?.hide();
        ref2.current?.hide();
        ref4.current?.hide();
      }
    }, 1200);
  }, [isLoading]);

  const formattedInvoiceNumber = Strings.INVOICE_NUM.replace(
    'X',
    invoiceNumber
  );

  return (
    <View style={[styles.container]}>
      <View>
        <ShimmerText
          ref={ref1}
          shimmerStyle={styles.shimmer30}
          textStyle={[styles.invoice]}
          text={formattedInvoiceNumber}
        />

        <ShimmerText
          ref={ref2}
          shimmerStyle={styles.shimmer40}
          textStyle={[styles.lightText]}
          text={getFormattedDate(date, 'short-with-year')}
        />
      </View>
      <View style={styles.padding}>
        <ShimmerText
          ref={ref4}
          shimmerStyle={styles.shimmer20}
          textStyle={[styles.amount]}
          text={getFormattedAmount(amount)}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: colors.charlestonGrey.color,
    marginBottom: hp(2),
    paddingHorizontal: wp(2.6),
    paddingVertical: hp(2.5),
    borderRadius: 6,
  },

  invoice: {
    ...fontConfig.default.medium,
    fontSize: 16,
    color: colors.white.color,
  },
  lightText: {
    ...fontConfig.default.regular,
    fontSize: 14,
    color: colors.white.color,
  },
  amount: {
    ...fontConfig.default.bold,
    fontSize: 18,
    color: colors.white.color,
  },
  shimmer30: {
    width: wp(30),
    marginVertical: hp(0.5),
  },
  shimmer20: {
    width: wp(20),
    marginVertical: hp(0.5),
  },
  shimmer40: {
    width: wp(40),
    marginVertical: hp(0.5),
  },
  padding: { paddingTop: hvp(3) },
});
