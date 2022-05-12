import {
  colors,
  ZCard,
  fontConfig,
  SVGS,
  LoadingComponent,
  GradientText,
  Button,
  ButtonVariants,
} from '@zonofi/design-system';
import { currencyFormat, isWeb, Strings } from '@zonofi/helpers';
import React, { useEffect, useState } from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { View, Text, StyleSheet, Linking } from 'react-native';
import {
  BankAccount,
  getCustomerInvite,
  GetPaymentResponse,
  store,
  useLazyGetBankAccountsQuery,
  useLazyGetPaymentQuery,
  useLazyGetWorkSpaceDetailsByIdQuery,
} from '@zonofi/store';
import _, { isUndefined } from 'lodash';
/* eslint-disable-next-line */
export interface PaymentSuccessCardProps {
  paymentId?: string | null;
  navigateToPaymentScreen?: () => void;
  cashBackReceived?: number;
  navigateToVendorScreen: () => void;
}
export enum PaymentRequestStatusEnum {
  PENDING = 'P',
  FAILED = 'F',
  SUCCESS = 'S',
  CANCELLED = 'C',
}
export const PaymentSuccessCard: React.FC<PaymentSuccessCardProps> = ({
  paymentId,
  navigateToPaymentScreen,
  cashBackReceived,
  navigateToVendorScreen,
}) => {
  const [getPayment, getPaymentResponse] = useLazyGetPaymentQuery();
  const [isProcessing, setIsProcessing] = useState(true);
  const [bankDetails, setBankDetails] = useState<BankAccount>();
  const customerInviteData = getCustomerInvite(store.getState());
  const [
    getWorkSpaceData,
    workSpaceDetails,
  ] = useLazyGetWorkSpaceDetailsByIdQuery();

  useEffect(() => {
    if (customerInviteData.seller?.workspaceId) {
      getWorkSpaceData(customerInviteData.seller.workspaceId);
    }
  }, [customerInviteData.seller?.workspaceId]);
  const [
    getBankAccount,
    getBankAccountResponse,
  ] = useLazyGetBankAccountsQuery();

  useEffect(() => {
    if (customerInviteData && customerInviteData?.buyer) {
      getBankAccount({
        id: customerInviteData?.buyer?.workspaceId,
        isUsedForCashBack: true,
      });
    }
  }, [customerInviteData]);

  const [canViewCards, setCanViewCards] = useState({
    amountPaid: false,
    cashBackReceived: false,
    hideCashBackSummary: false,
  });

  useEffect(() => {
    // repeat with the interval of 3 seconds
    const paymentTimer = setInterval(() => {
      if (isProcessing && paymentId) {
        getPayment(paymentId);
      } else {
        setIsProcessing(false);
      }
    }, 5000);
    // after 15 seconds stop polling Payment API if it is not success...
    setTimeout(function () {
      setIsProcessing(false);
      clearInterval(paymentTimer);
    }, 15000);
  }, []);

  useEffect(() => {
    if (
      getBankAccountResponse.isSuccess &&
      getBankAccountResponse.data &&
      getBankAccountResponse.data?.statusCode === 200 &&
      getBankAccountResponse.data?.bankAccounts?.length > 0
    ) {
      //considering buyer can have only one account
      setBankDetails(getBankAccountResponse?.data?.bankAccounts[0]);
    }
  }, [getBankAccountResponse]);

  useEffect(() => {
    if (paymentId) {
      getPayment(paymentId);
    } else {
      setIsProcessing(false);
    }
  }, [paymentId]);

  useEffect(() => {
    if (cashBackReceived) {
      setCanViewCards((canViewCards) => ({
        ...canViewCards,
        cashBackReceived: true,
      }));
    }
  }, [cashBackReceived]);

  useEffect(() => {
    if (getPaymentResponse?.isSuccess && getPaymentResponse.data) {
      if (
        getPaymentResponse.data?.status === PaymentRequestStatusEnum.SUCCESS
      ) {
        setIsProcessing(false);
        setCanViewCards((canViewCards) => ({
          ...canViewCards,
          amountPaid: true,
        }));
      } else if (
        getPaymentResponse.data?.status === PaymentRequestStatusEnum.CANCELLED &&
        !_.isUndefined(navigateToPaymentScreen)
      ) {
        navigateToPaymentScreen();
      } else if (
        getPaymentResponse.data?.status !== PaymentRequestStatusEnum.SUCCESS &&
        !isProcessing &&
        !_.isUndefined(navigateToPaymentScreen)
      ) {
        navigateToPaymentScreen();
      } else {
        setIsProcessing(true);
      }
    } else if (getPaymentResponse.isError) {
      setIsProcessing(false);
      if (!_.isUndefined(navigateToPaymentScreen))
        navigateToPaymentScreen && navigateToPaymentScreen();
    } else {
      setIsProcessing(true);
    }
  }, [getPaymentResponse, isProcessing]);

  return (
    <View style={styles.container}>
      <ZCard style={styles.cardStyle}>
        <Text style={styles.paidTextStyle}>
          {Strings.TRANSFERRED.toLocaleUpperCase()}
        </Text>
        <View style={styles.spacingStyle}>
          <View style={styles.upperStyle}>
            <View style={styles.columnLeft}>
              <GradientText
                text={
                  getPaymentResponse.data &&
                  `${currencyFormat.format(
                    getPaymentResponse.data?.amountPaid
                  )}`
                }
                size={38}
              >
                {getPaymentResponse.data &&
                  currencyFormat.format(getPaymentResponse.data?.amountPaid)}
              </GradientText>
            </View>
            <View style={styles.columnRight}>
              {isWeb() ? (
                <img src={SVGS.Tick} height={40} />
              ) : (
                //@ts-ignore
                <SVGS.Tick />
              )}
            </View>
          </View>
          <Text
            onPress={() =>
              Linking.openURL(
                'yruenb73hgn8i2ndhbkmqnhbd723gdbjbhcgvbjkfjkbvnjjnvekjdfbvyfvxgvsaghcvxsj'
              )
            }
            style={[styles.linkStyle, styles.linkPaddingStyle]}
          >
            {Strings.DOWNLOAD_RECEIPT.toLocaleUpperCase()}
          </Text>
        </View>
        <View style={styles.DividerPadding}>
          <View style={styles.HDivider} />
        </View>
        <Text
          style={[
            styles.receiptStyle,
            styles.amountPaidTextStyle,
            styles.linkPaddingStyle,
          ]}
        >
          {`${Strings.AMOUNT_PAID_TEXT}`}
          <Text style={[styles.receiptStyle, styles.distributorStyle]}>
            {` ${workSpaceDetails.data?.spaceName}`}
          </Text>
        </Text>
        <Button
          variant={ButtonVariants.color_filled_action}
          text={Strings.VIEW_LEDGER}
          onPress={navigateToVendorScreen}
          style={styles.buttonStyle}
          textStyle={{
            fontSize: 14,
            fontFamily: fontConfig.default.mulishBold.fontFamily,
            fontWeight: fontConfig.default.mulishBold.fontWeight,
            textAlign: 'left',
          }}
        />
      </ZCard>
      <LoadingComponent
        isVisible={isProcessing}
        text={Strings.PROCESSING_PAYMENT}
      />
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    width: wp('90%'),
  },
  cardStyle: {
    backgroundColor: colors.cardShadowColor.color,
    paddingVertical: hp('3%'),
    paddingHorizontal: wp('2%'),
    borderRadius: 10,
    paddingBottom: hp('3%'),
  },
  paidTextStyle: {
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    color: colors.zonoWhite.color,
    fontSize: 13,
    letterSpacing: 2,
    paddingLeft: wp('3%'),
  },
  spacingStyle: {
    paddingTop: hp('1%'),
  },
  upperStyle: { flexDirection: 'row', paddingLeft: wp('3%') },
  columnLeft: { flexDirection: 'column', width: wp('50%') },
  columnRight: {
    flexDirection: 'column',
    alignContent: 'flex-end',
    paddingLeft: wp('4%'),
    paddingRight: wp('2%'),
  },
  textStyle: {
    marginTop: wp('3%'),
    flex: 1,
    fontSize: 20,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    color: colors.zonoWhite.color,
    alignSelf: 'flex-start',
    paddingBottom: wp('3%'),
  },
  HDivider: {
    backgroundColor: colors.darkGreyBorderColor.color,
    borderColor: colors.darkGreyBorderColor.color,
    width: wp('80%'),
    marginVertical: hp('0.5%'),
    height: 1,
    borderWidth: 0.5,
    justifyContent: 'flex-start',
    paddingLeft: wp('12%'),
  },
  DividerPadding: {
    paddingTop: hp('1.5%'),
    paddingBottom: hp('1.5%'),
    marginLeft: wp('3%'),
  },
  receiptStyle: {
    fontSize: 14,
    color: colors.zonoWhite.color,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
  },
  distributorStyle: {
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
  },
  linkStyle: {
    fontSize: 12,
    color: colors.christmasBrightGreen.color,
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
  },
  linkPaddingStyle: {
    paddingLeft: wp('3'),
  },
  amountPaidTextStyle: {
    fontSize: 14,
  },
  buttonStyle: {
    width: wp(50),
    alignSelf: 'flex-start',
    backgroundColor: colors.labelColor.grey100,
    marginLeft: wp(3),
    marginTop: hp(2),
  },
});
