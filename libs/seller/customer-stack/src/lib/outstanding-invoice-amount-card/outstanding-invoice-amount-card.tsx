import { Button, fontConfig } from '@zonofi/seller-design-system';
import { colors } from '@zonofi/seller-design-system';
import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import _ from 'lodash';
import { areNil, ShimmerTextRefObject } from '@zonofi/zono-money-helpers';
import {
  getFormattedAmount,
  getFormattedDate,
  getFormattedString,
  useAppSelector,
} from '@zonofi/seller-utilities';
import { Divider } from 'react-native-paper';
import {
  getCustomerInvoiceItemData,
  getWorkspace,
  updateAmountToPay,
  useGetCustomerInvoicesMutation,
  useLazyGetPaymentLinkQuery,
} from '@zonofi/seller-rtk-store';
import { LoadingSpinner, shareMessage, Strings } from '@zonofi/shared';
import { useDispatch } from 'react-redux';
import { ShimmerText } from '@zonofi/shared';
import {
  heightPercentageToDPBoundsViewPort as hvp,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';
/* eslint-disable-next-line */
export interface OutstandingInvoiceAmountCardProps {
  onPress: () => void;
  isLoading?: boolean;
}

export const OutstandingInvoiceAmountCard: React.FC<
  OutstandingInvoiceAmountCardProps
> = ({ onPress, isLoading = false }) => {
  const [request, response] = useGetCustomerInvoicesMutation();
  const [paymentRequest, paymentResponse] = useLazyGetPaymentLinkQuery();
  const customerItem = useAppSelector(getCustomerInvoiceItemData);
  const workspaceDetails = useAppSelector(getWorkspace);
  const dispatch = useDispatch();
  useEffect(() => {
    if (!areNil([customerItem.sellerWorkspaceId, customerItem.inviteId])) {
      request({
        sellerWorkspaceId: customerItem.sellerWorkspaceId,
        inviteId: customerItem.inviteId,
        includeDueInvoice: true,
        includeInvoiceDetails: true,
        includeLastPayment: true,
      });
      paymentRequest({
        workspaceId: workspaceDetails?.id,
        inviteId: customerItem.inviteId,
      });
    }
  }, [customerItem]);
  const customerDetails = response?.data?.customers[0];
  const formattedInvoiceAmountDate = `${getFormattedAmount(
    customerDetails?.lastPayment?.amountPaid
  )} on ${getFormattedDate(
    customerDetails?.lastPayment?.paymentDate.toString(),
    'short-simple'
  )}`;

  const message = `Dear ${customerItem?.companyName}, \n${workspaceDetails?.spaceName} has requested to pay online using ${paymentResponse?.data?.linkURL}, Ignore if already paid.\nSimplify collection and Credit.`;

  const ref1 = React.useRef<ShimmerTextRefObject>(null);
  const ref2 = React.useRef<ShimmerTextRefObject>(null);
  const ref3 = React.useRef<ShimmerTextRefObject>(null);

  // React.useEffect(() => {
  //   // setTimeout(() => {
  //   if (!isLoading) {
  //     ref1.current?.show();
  //     ref2.current?.show();
  //     ref3.current?.show();
  //   } else {
  //     ref1.current?.hide();
  //     ref2.current?.hide();
  //     ref3.current?.hide();
  //   }
  //   // }, 800);
  // }, [isLoading]);

  return (
    <>
      {response?.isLoading ? (
        <LoadingSpinner
          size={'large'}
          containerStyle={[styles.loadingSpinner]}
          customStyle={styles.customStyle}
        />
      ) : (
        <View style={styles.detailsContainer}>
          {/* <ShimmerText
        ref={ref1}
        text={_.startCase(customerDetails?.companyName?.toLocaleLowerCase())}
        textStyle={styles.regularText18}
        shimmerStyle={styles.shimmer30}
      /> */}
          <Text style={styles.regularText18}>
            {_.startCase(customerDetails?.companyName?.toLocaleLowerCase())}
          </Text>
          <View style={styles.invoiceInfoContainer}>
            <View style={{ paddingLeft: 20, paddingRight: 50 }}>
              <Text style={styles.mediumText10}>
                {Strings.TOTAL_OUTSTANDING.toLocaleUpperCase()}
              </Text>
              {/* <ShimmerText
            ref={ref2}
            text={getFormattedAmount(customerDetails?.outStandingBalance)}
            textStyle={styles.regularText16}
            shimmerStyle={styles.shimmer15}
          /> */}
              <Text style={styles.regularText16}>
                {getFormattedAmount(customerDetails?.outStandingBalance)}
              </Text>
            </View>
            <View style={{ width: wp(45) }}>
              <Text style={styles.mediumText10}>
                {Strings.LAST_PAYMENT_AMT_DATE.toLocaleUpperCase()}
              </Text>
              {/* <ShimmerText
            ref={ref3}
            text={formattedInvoiceAmountDate}
            textS 
            shimmerStyle={styles.shimmer30}
          /> */}
              <Text style={styles.regularText16}>
                {formattedInvoiceAmountDate}
              </Text>
            </View>
          </View>
        </View>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  detailsContainer: {
    backgroundColor: colors.gunMetal.opacity50,
    marginBottom: 10,
    paddingRight: wp(2),
    borderColor: colors.crayolaGreen.color,
    borderWidth: 1,
    borderRadius: 10,
    marginHorizontal: wp(2),
  },
  regularText18: {
    ...fontConfig.default.medium,
    fontSize: 18,
    color: colors.white.color,
    paddingLeft: 20,
    paddingBottom: 10,
    paddingTop: 5,
  },
  mediumText10: {
    ...fontConfig.default.medium,
    fontSize: 10,
    color: colors.metallicSilver.primaryShade,
    letterSpacing: 1,
  },
  divider: {
    backgroundColor: colors.manatee.opacity20,
    height: 1,
    marginHorizontal: 12,
  },
  invoiceInfoContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    paddingBottom: 12,
  },
  regularText16: {
    ...fontConfig.default.regular,
    fontSize: 16,
    color: colors.white.color,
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
  customStyle: {
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
  },
  loadingSpinner: {
    paddingHorizontal: wvp(60),
    paddingVertical: hvp(10),
  },
});
