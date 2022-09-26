import React, { useEffect, useState } from 'react';
import {
  colors,
  FloatingLabelInput,
  fontConfig,
  GradientText,
  OptionsButton,
} from '@zonofi/zono-money-design-system';
import {
  InputKeyboardType,
  Strings,
  valueRequired,
  amountValidate,
  PaymentRequestStatusEnum,
  ErrorVariants,
  useAppSelector,
} from '@zonofi/zono-money-helpers';
import { View, StyleSheet, Text } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {
  getCustomerInvite,
  getPaymentDetails,
  Toast,
  store,
  updatePayableAmount,
  useGetPatyBookAccountMutation,
  useLazyGetPaymentQuery,
  useLazyGetWorkSpaceDetailsByIdQuery,
  showToast,
  Customer,
} from '@zonofi/zono-money-store';
import { useDispatch, useSelector } from 'react-redux';
import _ from 'lodash';

/* eslint-disable-next-line */
interface PaymentFormData {
  headerText?: string;
  dataValue: string;
  id?: string;
}
export interface PaymentFormProps {
  paymentRequestId?: string | null;
}

// eslint-disable-next-line no-empty-pattern
export const PaymentForm: React.FC<PaymentFormProps> = ({
  paymentRequestId,
}) => {
  const MASK_PATTERN = '999999999999999999999';
  const [paymentFormData, setpaymentFormData] = useState<PaymentFormData[]>([]);
  const custInviteData = getCustomerInvite(store.getState());
  const paymentData = useAppSelector((state) => getPaymentDetails(state));
  const [selectedAmount, setSelectedAmount] = useState('');
  const [value, setValue] = useState('');
  const [getPayment, getPaymentResponse] = useLazyGetPaymentQuery();

  const dispatch = useDispatch();
  const [getPartyAccountData, partyAccountData] =
    useGetPatyBookAccountMutation();

  useEffect(() => {
    if (paymentRequestId) {
      getPayment(paymentRequestId);
    }
  }, [paymentRequestId]);

  useEffect(() => {
    if (getPaymentResponse.isSuccess && getPaymentResponse.data) {
      if (
        getPaymentResponse.data?.status !== PaymentRequestStatusEnum.SUCCESS
      ) {
        dispatch(
          showToast({
            message: Strings.PAYMENT_FAILURE_MESSAGE,
            type: ErrorVariants.DANGER,
            canDisplay: true,
            responseStatus: Strings.PAYMENT_FAILURE_HEADER_MESSAGE,
          })
        );
      }
    }
  }, [getPaymentResponse]);

  useEffect(() => {
    if (
      custInviteData.buyer?.workspaceId &&
      custInviteData.seller?.workspaceId
    ) {
      getPartyAccountData({
        buyerWorkspaceId: custInviteData.buyer?.workspaceId,
        sellerWorkspaceId: custInviteData.seller?.workspaceId,
      });
    }
  }, [custInviteData]);

  const [getWorkSpaceData, workSpaceDetails] =
    useLazyGetWorkSpaceDetailsByIdQuery();

  useEffect(() => {
    if (custInviteData.seller?.workspaceId) {
      getWorkSpaceData(custInviteData.seller.workspaceId);
    }
  }, [custInviteData.seller?.workspaceId]);

  useEffect(() => {
    if (value) {
      const selectedData = paymentFormData.find((x) => x.id == value);
      selectedData && setSelectedAmount(selectedData?.dataValue);
    }
  }, [value]);

  useEffect(() => {
    if (!_.isEmpty(selectedAmount)) {
      dispatch(
        updatePayableAmount({
          amountToPay: Number(selectedAmount),
          canPay: parseFloat(selectedAmount) > 0,
        })
      );
    }
  }, [selectedAmount]);

  useEffect(() => {
    if (partyAccountData.isSuccess && partyAccountData.data) {
      const customerData = partyAccountData?.data.customers?.find(
        (x) => x.buyerWorkspaceId === custInviteData?.buyer?.workspaceId
      );
      if (!_.isUndefined(customerData)) {
        const paymentData: PaymentFormData[] =
          customerData?.overdueAmount === 0
            ? [
                {
                  headerText: Strings.TOTAL_DUE,
                  dataValue: customerData?.outStandingBalance?.toString(),
                  id: Math.random().toString(),
                },
              ]
            : [
                {
                  headerText: Strings.OVERDUE_AMOUNT,
                  dataValue: customerData?.overdueAmount?.toString(),
                  id: Math.random().toString(),
                },
                {
                  headerText: Strings.TOTAL_DUE,
                  dataValue: customerData?.outStandingBalance?.toString(),
                  id: Math.random().toString(),
                },
              ];
        setpaymentFormData(paymentData);
      }
    }
  }, [partyAccountData]);

  useEffect(() => {
    if (paymentData) {
      const selectedValue = paymentFormData.find(
        (x) => x.dataValue === paymentData?.amountToPay.toString()
      );
      if (selectedValue && selectedValue.id) setValue(selectedValue.id);
      else setValue('');
    }
  }, [paymentData, paymentFormData]);

  return (
    <View style={styles.container}>
      <View style={styles.distributorNameStyle}>
        <GradientText
          text={
            workSpaceDetails.data?.businessDetails?.companyName ||
            workSpaceDetails.data?.spaceName
          }
        />
      </View>
      <View style={styles.viewStyle}>
        <Text style={styles.textStyle}>{Strings.SELECT_PAYMENT}</Text>
        <View style={styles.subViewStyle}>
          <OptionsButton
            data={paymentFormData}
            optionWidth={paymentFormData.length === 1 ? 90 : 45}
            value={value}
            setValue={setValue}
            optionHeight={8}
            isCurrencyFormat={true}
          />
        </View>
        <FloatingLabelInput
          mode={'flat'}
          label={'Enter Payable Amount'}
          prefixText={Strings.RUPEE_SIGN}
          initialValue={paymentData?.amountToPay.toString()}
          outlineColor={''}
          validationRules={[valueRequired, amountValidate]}
          keyboardType={InputKeyboardType.PHONE}
          onChangeText={(event) => {
            setSelectedAmount(event);
          }}
          mask={{
            mask: MASK_PATTERN,
          }}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { marginVertical: hp(2), height: hp(22), width: wp(90) },
  textStyle: {
    fontSize: 13,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    textTransform: 'uppercase',
    color: colors.labelColor.grey,
    paddingVertical: hp('1%'),
    letterSpacing: 2,
    paddingLeft: wp('1%'),
  },
  viewStyle: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'flex-start',
  },
  subViewStyle: {
    paddingBottom: hp('1%'),
  },
  distributorNameStyle: {
    paddingLeft: wp('1%'),
  },
});

export default PaymentForm;
