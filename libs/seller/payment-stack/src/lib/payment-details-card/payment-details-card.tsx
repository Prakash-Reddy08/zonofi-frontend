import { Button, fontConfig, Tag } from '@zonofi/seller-design-system';
import { colors } from '@zonofi/seller-design-system';
import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import _ from 'lodash';
import {
  areNil,
  ShimmerRefObject,
  ShimmerTextRefObject,
  Strings,
} from '@zonofi/zono-money-helpers';
import {
  getFormattedAmount,
  getFormattedDate,
  getFormattedString,
  PaymentStatus,
  StatusVariants,
  useAppSelector,
} from '@zonofi/seller-utilities';
import { Divider } from 'react-native-paper';
import {
  getCustomerInvoiceItemData,
  getWorkspace,
  updateAmountToPay,
  useGetCustomerInvoicesMutation,
  useLazyGetIndividualPaymentsQuery,
  useLazyGetPaymentLinkQuery,
} from '@zonofi/seller-rtk-store';
import { shareMessage } from '@zonofi/shared';
import { useDispatch } from 'react-redux';
import {
  ShimmerText,
  ShimmerView,
} from '@zonofi/field-collection-design-system';
import { PaymentDetailsCardItem } from '../payment-details-card-item/payment-details-card-item';

/* eslint-disable-next-line */
export interface PaymentDetailsCardProps {
  paymentId: string;
  isLoading?: boolean;
}

export const PaymentDetailsCard: React.FC<PaymentDetailsCardProps> = ({
  paymentId,
  isLoading = false,
}) => {
  const [paymentRequest, paymentResponse] = useLazyGetIndividualPaymentsQuery();
  useEffect(() => {
    paymentRequest({
      paymentId: paymentId,
      includeSettlement: true,
    });
  }, []);

  const ref1 = React.useRef<ShimmerTextRefObject>(null);
  const ref2 = React.useRef<ShimmerTextRefObject>(null);
  const viewRef = React.useRef<ShimmerRefObject>(null);
  const paymentType =
    paymentResponse?.data?.paymentType === 'OFLN'
      ? Strings.OFFLINE
      : Strings.ONLINE;
  React.useEffect(() => {
    setTimeout(() => {
      if (!paymentResponse.isLoading) {
        ref1.current?.show();
        ref2.current?.show();
        viewRef.current?.show();
      } else {
        ref1.current?.hide();
        ref2.current?.hide();
        viewRef.current?.hide();
      }
    }, 800);
  }, [paymentResponse.isLoading]);

  const getStatusStyle = (paymentStatus: string) => {
    switch (paymentStatus) {
      case PaymentStatus.SUCCESSFUL:
        return <Tag variant={StatusVariants.SUCCESS} text={'Successful'} />;
      case PaymentStatus.PENDING:
        return <Tag variant={StatusVariants.WARNING} text={'Pending'} />;
      case PaymentStatus.UNSUCCESSFUL:
        return <Tag variant={StatusVariants.ERROR} text={'Unsuccessful'} />;
      case PaymentStatus.CANCELLED:
        return <Tag variant={StatusVariants.ERROR} text={'Cancelled'} />;
      case PaymentStatus.SETTLED:
        return <Tag variant={StatusVariants.WAITING} text={'Settled'} />;
      case PaymentStatus.SETTLMENT_INITIATED:
        return (
          <Tag variant={StatusVariants.WARNING} text={'Settlement Initiated'} />
        );
      default:
        return null;
    }
  };

  return (
    <View style={styles.detailsContainer}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <View>
          <ShimmerText
            ref={ref1}
            text={
              _.startCase(
                paymentResponse?.data?.paymentInvoiceMap[0]?.invoice?.customerName.toLocaleLowerCase()
              ) ?? Strings.EMPTY
            }
            textStyle={styles.regularText18}
            shimmerStyle={styles.shimmer30}
          />
          <ShimmerText
            ref={ref2}
            text={`${Strings.PAYMENT_ID.toLocaleUpperCase()} : ${
              paymentResponse?.data?.paymentRefCode ?? Strings.EMPTY
            }`}
            textStyle={styles.mediumText12}
            shimmerStyle={styles.shimmer15}
          />
        </View>
        <ShimmerView
          ref={viewRef}
          shimmerStyle={styles.shimmer20}
          style={{ marginVertical: 20, marginRight: 10 }}
        >
          {getStatusStyle(paymentResponse?.data?.status)}
        </ShimmerView>
      </View>
      <Divider style={styles.divider} />
      <PaymentDetailsCardItem
        heading1={Strings.DATE}
        value1={getFormattedDate(
          paymentResponse?.data?.paymentDate ?? Strings.EMPTY,
          'short-with-year'
        )}
        heading2={Strings.AMOUNT}
        value2={getFormattedAmount(paymentResponse?.data?.amountPaid)}
      />
      <PaymentDetailsCardItem
        heading1={Strings.PAYMENT_MODE}
        value1={_.startCase(
          paymentResponse?.data?.paymentMode.toLocaleLowerCase() ??
            Strings.EMPTY
        )}
        heading2={Strings.PAYMENT_TYPE}
        value2={paymentType ?? Strings.EMPTY}
      />
      <PaymentDetailsCardItem
        heading1={Strings.TRANSACTION_ID}
        value1={paymentResponse?.data?.paymentRefCode ?? Strings.EMPTY}
        heading2={Strings.TEAM_MEMBER}
        value2={''}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  detailsContainer: {
    backgroundColor: colors.darkGunmetal.primary,
    marginBottom: 10,
    marginHorizontal: wp(-3),
    paddingBottom: 10,
  },
  regularText18: {
    ...fontConfig.default.medium,
    fontSize: 18,
    color: colors.white.color,
    paddingLeft: 20,
    paddingTop: 10,
  },
  mediumText12: {
    ...fontConfig.default.medium,
    fontSize: 12,
    color: colors.metallicSilver.primaryShade,
    letterSpacing: 1.2,
    paddingLeft: 20,
    paddingBottom: 20,
  },
  divider: {
    backgroundColor: colors.manatee.opacity20,
    height: 1,
    marginHorizontal: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  shimmer15: {
    width: wp(15),
    marginHorizontal: wp(2),
  },
  shimmer30: {
    width: wp(30),
    marginHorizontal: wp(3.5),
  },
  shimmer20: {
    marginVertical: 20,
    marginRight: 10,
    width: wp(30),
    maxWidth: wp(30),
    height: hp(4),
  },
  tag: {
    paddingVertical: hp(1),
    paddingHorizontal: wp(1),
    marginHorizontal: wp(1),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 4,
    width: wp(30),
    maxWidth: wp(30),
  },
});
