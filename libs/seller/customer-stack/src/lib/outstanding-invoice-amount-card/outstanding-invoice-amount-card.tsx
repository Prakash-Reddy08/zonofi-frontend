import { Button, fontConfig } from '@zonofi/seller-design-system';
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
  ShimmerTextRefObject,
  Strings,
} from '@zonofi/zono-money-helpers';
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
import { shareMessage } from '@zonofi/shared';
import { useDispatch } from 'react-redux';
import { ShimmerText } from '@zonofi/field-collection-design-system';

/* eslint-disable-next-line */
export interface OutstandingInvoiceAmountCardProps {
  onPress: () => void;
}

export const OutstandingInvoiceAmountCard: React.FC<
  OutstandingInvoiceAmountCardProps
> = ({ onPress }) => {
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

  React.useEffect(() => {
    setTimeout(() => {
      if (!response.isLoading) {
        ref1.current?.show();
        ref2.current?.show();
        ref3.current?.show();
      } else {
        ref1.current?.hide();
        ref2.current?.hide();
        ref3.current?.hide();
      }
    }, 800);
  }, [response.isLoading]);

  return (
    <View style={styles.detailsContainer}>
      <ShimmerText
        ref={ref1}
        text={_.startCase(customerDetails?.companyName?.toLocaleLowerCase())}
        textStyle={styles.regularText18}
        shimmerStyle={styles.shimmer30}
      />
      <Divider style={styles.divider} />
      <View style={styles.invoiceInfoContainer}>
        <View style={{ paddingLeft: 20, paddingRight: 50 }}>
          <Text style={styles.mediumText10}>
            {Strings.TOTAL_OUTSTANDING.toLocaleUpperCase()}
          </Text>
          <ShimmerText
            ref={ref2}
            text={getFormattedAmount(customerDetails?.outStandingBalance)}
            textStyle={styles.boldText18}
            shimmerStyle={styles.shimmer15}
          />
        </View>
        <View>
          <Text style={styles.mediumText10}>
            {Strings.LAST_INVOICE_AMT_DATE.toLocaleUpperCase()}
          </Text>
          <ShimmerText
            ref={ref3}
            text={formattedInvoiceAmountDate}
            textStyle={styles.boldText18}
            shimmerStyle={styles.shimmer30}
          />
        </View>
      </View>
      <View style={{ flexDirection: 'row' }}>
        {/* <Button
          variant={'gradient'}
          text={_.startCase(Strings.PAY_NOW)}
          onPress={() => {
            if (customerDetails) {
              if (customerDetails.outStandingBalance) {
                dispatch(
                  updateAmountToPay(customerDetails?.outStandingBalance)
                );
                onPress();
              }
            }
          }}
          style={{
            paddingHorizontal: wp(13.5),
            paddingVertical: hp(2.2),
            borderRadius: 6,
          }}
          outerStyle={{
            paddingLeft: wp(5),
            paddingRight: wp(4),
            paddingBottom: wp(5),
          }}
        /> */}
        <Button
          variant={'gradient'}
          text={Strings.SHARE_PAYMENT}
          onPress={() => {
            shareMessage(message);
          }}
          style={{
            paddingHorizontal: wp(27),
            paddingVertical: hp(2.2),
            borderRadius: 6,
          }}
          outerStyle={{
            marginLeft: wp(0.5),
            paddingHorizontal: wp(5),
            paddingBottom: wp(5),
          }}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  detailsContainer: {
    backgroundColor: colors.darkGunmetal.primary,
    marginBottom: 15,
  },
  regularText18: {
    ...fontConfig.default.regular,
    fontSize: 18,
    color: colors.white.color,
    paddingLeft: 20,
    paddingVertical: 20,
  },
  mediumText10: {
    ...fontConfig.default.medium,
    fontSize: 10,
    color: colors.metallicSilver.primaryShade,
  },
  divider: {
    backgroundColor: colors.manatee.opacity20,
    height: 1,
    marginHorizontal: 12,
  },
  invoiceInfoContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    paddingBottom: 30,
    paddingTop: 15,
  },
  boldText18: {
    ...fontConfig.default.bold,
    fontSize: 18,
    color: colors.white.color,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  shimmer15: {
    width: wp(15),
    marginVertical: hp(3),
    marginHorizontal: wp(2),
  },
  shimmer30: {
    width: wp(30),
    marginVertical: hp(3),
    marginHorizontal: wp(2),
  },
});
