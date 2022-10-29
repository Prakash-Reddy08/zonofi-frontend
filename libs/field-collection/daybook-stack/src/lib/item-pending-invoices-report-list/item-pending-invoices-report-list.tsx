import { fontConfig } from '@zonofi/zono-money-design-system';
import {
  colors,
  ShimmerText,
  ShimmerView,
} from '@zonofi/field-collection-design-system';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ShimmerTextRefObject, Strings } from '@zonofi/zono-money-helpers';
import Icon from 'react-native-easy-icon';
import moment from 'moment';
import { Invoice } from '@zonofi/zono-money-store';

interface ItemPendingInvoicesReportListProps {
  invoice: Invoice;
}

export const ItemPendingInvoicesReportList: React.FC<
  ItemPendingInvoicesReportListProps
> = ({ invoice }) => {
  const ref = React.useRef<ShimmerTextRefObject>(null);
  const ref1 = React.useRef<ShimmerTextRefObject>(null);
  const ref2 = React.useRef<ShimmerTextRefObject>(null);
  const ref3 = React.useRef<ShimmerTextRefObject>(null);
  const ref4 = React.useRef<ShimmerTextRefObject>(null);

  React.useEffect(() => {
    setTimeout(() => {
      ref?.current?.show();
      ref1?.current?.show();
      ref2?.current?.show();
      ref3?.current?.show();
      ref4?.current?.show();
    }, 1200);
  }, []);

  return (
    <View style={styles.container}>
      <View>
        <ShimmerText
          ref={ref}
          text={invoice?.customerName}
          textStyle={styles.medium18}
          shimmerStyle={styles.width40}
        />
        <View style={styles.flexRow}>
          <ShimmerText
            ref={ref1}
            text={invoice?.docNumber}
            textStyle={styles.regular14}
            shimmerStyle={styles.width8}
          />
          <Icon color="white" name="dot-single" type="entypo" size={18} />
          <ShimmerText
            ref={ref2}
            text={moment(invoice?.invoiceDate)?.format('Do MMM')}
            textStyle={styles.regular14}
            shimmerStyle={styles.width8}
          />
        </View>
      </View>
      <View>
        <ShimmerText
          ref={ref3}
          text={Strings.AMOUNT_RUPPES.replace(
            'X',
            invoice?.invoiceAmount?.toLocaleString()
          )}
          textStyle={styles.medium18}
          shimmerStyle={styles.width20}
        />

        <ShimmerView
          ref={ref4}
          style={styles.paymentMethodContainer}
          shimmerStyle={styles.width15}
        >
          <Text style={styles.regular12}>
            {moment(invoice?.dueDate).format('YYYY-MM-DD')}
          </Text>
        </ShimmerView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.charlestonGrey.color,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: wp(3),
    paddingVertical: hp(2),
    marginTop: hp(1.5),
    borderRadius: 10,
  },
  medium18: {
    ...fontConfig.default.circularStdMedium,
    fontSize: 18,
    color: colors.white.color,
  },
  regular14: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 14,
    color: colors.white.color,
  },
  regular12: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 12,
    color: colors.white.color,
  },
  width40: {
    width: wp(40),
  },
  width15: {
    width: wp(15),
  },
  width20: {
    width: wp(20),
  },
  width8: {
    width: wp(8),
  },
  flexRow: {
    flexDirection: 'row',
    marginTop: hp(0.5),
    alignItems: 'center',
  },
  paymentMethodContainer: {
    flexDirection: 'row',
    paddingVertical: hp(0.5),
    paddingHorizontal: wp(1),
    backgroundColor: colors.darkJungleBlack.color,
    borderRadius: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: hp(0.5),
  },
});
