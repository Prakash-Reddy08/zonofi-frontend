import { Button, colors, fontConfig, Tag } from '@zonofi/seller-design-system';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Divider } from 'react-native-paper';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { StatusVariants, Strings } from '@zonofi/seller-utilities';
import moment from 'moment';
import {
  ShimmerRefObject,
  ShimmerTextRefObject,
} from '@zonofi/zono-money-helpers';
import {
  ShimmerText,
  ShimmerView,
} from '@zonofi/field-collection-design-system';

/* eslint-disable-next-line */
export interface LedgerItemProps {
  amount: number;
  date: string;
  invoiceNumber: string;
  isLoading: boolean;
}

export const LedgerItem: React.FC<LedgerItemProps> = ({
  amount,
  date,
  invoiceNumber,
  isLoading = false,
}) => {
  const ref1 = React.useRef<ShimmerTextRefObject>(null);
  const ref2 = React.useRef<ShimmerTextRefObject>(null);
  const ref3 = React.useRef<ShimmerTextRefObject>(null);
  const viewRef = React.useRef<ShimmerRefObject>(null);

  React.useEffect(() => {
    if (!isLoading) {
      ref1.current?.show();
      ref2.current?.show();
      ref3.current?.show();
      viewRef.current?.show();
    } else {
      ref1.current?.hide();
      ref2.current?.hide();
      ref3.current?.hide();
      viewRef.current?.hide();
    }
  }, [isLoading]);

  const formattedInvoiceNumber = `${Strings.INVOICE_NUM} • ${invoiceNumber}`;
  const formattedAmount = Strings.AMOUNT_RUPPES.replace(
    'X',
    amount.toLocaleString()
  );
  return (
    <View style={styles.container}>
      <View style={styles.rowContainer}>
        <View style={styles.center}>
          <ShimmerText
            ref={ref1}
            text={formattedInvoiceNumber}
            textStyle={styles.mediumText}
            shimmerStyle={styles.shimmer40}
          />
          <ShimmerText
            ref={ref2}
            text={moment(date).format(Strings.DATE_FORMAT)}
            textStyle={styles.regularText}
            shimmerStyle={styles.shimmer20}
          />
        </View>
        <View style={styles.center}>
          <ShimmerView ref={viewRef} shimmerStyle={styles.shimmer20}>
            <Tag variant={StatusVariants.ERROR} text={Strings.UNPAID} />
          </ShimmerView>
          <ShimmerText
            ref={ref3}
            text={formattedAmount}
            textStyle={styles.boldText}
            shimmerStyle={styles.shimmer20}
          />
        </View>
      </View>
      <Divider style={styles.divider} />
      <View style={styles.rowContainer}>
        <Button
          variant="plain"
          text={Strings.RECORD_MANUALLY}
          outerStyle={styles.width42}
          style={styles.buttonContainer}
          textStyle={styles.buttonText}
          onPress={() => {}}
        />
        <Button
          variant="plain"
          text={Strings.GENERATE_QR}
          outerStyle={styles.width42}
          style={styles.buttonContainer}
          textStyle={styles.buttonText}
          onPress={() => {}}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.darkGunmetal.primary,
    marginVertical: hp(0.5),
    paddingBottom: hp(1),
    paddingTop: hp(2),
    borderRadius: 6,
  },
  rowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: wp(4),
  },
  mediumText: {
    ...fontConfig.default.medium,
    fontSize: 16,
    color: colors.white.color,
    lineHeight: hp(2.25),
  },
  regularText: {
    ...fontConfig.default.regular,
    fontSize: 14,
    color: colors.white.color,
    lineHeight: hp(2.25),
  },
  boldText: {
    ...fontConfig.default.bold,
    fontSize: 18,
    color: colors.white.color,
  },
  divider: {
    backgroundColor: colors.manatee.opacity20,
    height: 1,
    marginBottom: hp(1),
    marginTop: hp(2),
  },
  width42: {
    width: wp(42),
  },
  buttonContainer: {
    backgroundColor: colors.arsenic.teritiary,
    paddingVertical: hp(1.5),
    borderRadius: 4,
  },
  buttonText: {
    ...fontConfig.default.medium,
    color: colors.mayaBlue.color,
    fontSize: 12,
    textAlign: 'center',
  },
  center: { justifyContent: 'center' },
  shimmer40: {
    width: wp(40),
    marginVertical: hp(0.5),
  },
  shimmer20: {
    width: wp(20),
    marginVertical: hp(0.5),
  },
});

export default LedgerItem;
