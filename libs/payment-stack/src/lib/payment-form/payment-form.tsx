import React, { useEffect, useState } from 'react';
import {
  colors,
  FloatingLabelInput,
  fontConfig,
  GradientText,
  OptionsButton,
} from '@zonofi/design-system';
import {
  InputKeyboardType,
  Strings,
  valueRequired,
  amountValidate,
  currencyFormat,
} from '@zonofi/helpers';
import { View, StyleSheet, Text } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {
  getCustomerInvite,
  getPaymentState,
  store,
  updatePayableAmount,
  useLazyGetPatyBookAccountQuery,
  useLazyGetWorkSpaceDetailsByIdQuery,
} from '@zonofi/store';
import { useDispatch, useSelector } from 'react-redux';
import _ from 'lodash';

/* eslint-disable-next-line */
interface PaymentFormData {
  headerText?: string;
  dataValue: string;
  id?: string;
}

// eslint-disable-next-line no-empty-pattern
export const PaymentForm: React.FC = () => {
  const MASK_PATTERN = '999999999999999999999';
  const [paymentFormData, setpaymentFormData] = useState<PaymentFormData[]>([]);
  const custInviteData = getCustomerInvite(store.getState());
  const paymentData = useSelector((state) => getPaymentState(store.getState()));
  const [selectedAmount, setSelectedAmount] = useState('');
  const [value, setValue] = useState('');

  const dispatch = useDispatch();
  const [getPartyAccountData, partyAccountData] =
    useLazyGetPatyBookAccountQuery();

  useEffect(() => {
    if (
      custInviteData.buyer?.workspaceId &&
      custInviteData.seller?.workspaceId
    ) {
      getPartyAccountData({
        PartyAccountBookRequest: {
          buyerWorkspaceId: custInviteData.buyer?.workspaceId,
          sellerWorkspaceId: custInviteData.seller?.workspaceId,
        },
        canUpdatePayment: false,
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
      selectedData && setSelectedAmount(selectedData.dataValue);
    }
  }, [value]);

  useEffect(() => {
    if (!_.isEmpty(selectedAmount)) {
      dispatch(
        updatePayableAmount({
          amountToPay: Number(selectedAmount),
          canPay: true,
        })
      );
    }
  }, [selectedAmount]);

  useEffect(() => {
    if (partyAccountData.isSuccess && partyAccountData.data) {
      const paymentData: PaymentFormData[] =
        partyAccountData?.data?.overDueAmount === 0
          ? [
              {
                headerText: Strings.TOTAL_DUE,
                dataValue:
                  partyAccountData?.data?.outStandingBalance.toString(),
                id: Math.random().toString(),
              },
            ]
          : [
              {
                headerText: Strings.OVERDUE_AMOUNT,
                dataValue: partyAccountData?.data?.overDueAmount.toString(),
                id: Math.random().toString(),
              },
              {
                headerText: Strings.TOTAL_DUE,
                dataValue:
                  partyAccountData?.data?.outStandingBalance.toString(),
                id: Math.random().toString(),
              },
            ];
      setpaymentFormData(paymentData);
    }
  }, [partyAccountData]);

  useEffect(() => {
    if (paymentData) {
      const selectedValue = paymentFormData.find(
        (x) =>
          x.dataValue === paymentData.paymentDetails?.amountToPay.toString()
      );
      if (selectedValue && selectedValue.id) setValue(selectedValue.id);
      else setValue('');
    }
  }, [paymentData, paymentFormData]);

  return (
    <View style={styles.container}>
      <View style={styles.distributorNameStyle}><GradientText text={workSpaceDetails?.data?.spaceName} /></View>
      <View style={styles.viewStyle}>
        <Text style={styles.textStyle}>{Strings.SELECT_PAYMENT}</Text>
        <View style={styles.subViewStyle}>
          <OptionsButton
            data={paymentFormData}
            optionWidth={paymentFormData.length === 1 ? 90 : 45}
            value={value}
            setValue={setValue}
            optionStyle={[styles.optionStyle]}
            optionHeight={8}
            isCurrencyFormat={true}
          />
        </View>
        <View style={styles.inputViewStyle}>
          <FloatingLabelInput
            mode={'flat'}
            label={'Enter Payable Amount'}
            prefixText={Strings.RUPEE_SIGN}
            initialValue={paymentData.paymentDetails?.amountToPay.toString()}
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
    </View>
  );
};

const styles = StyleSheet.create({
  container: { marginVertical: hp('2%') },
  textStyle: {
    fontSize: 13,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    textTransform: 'uppercase',
    color: colors.labelColor.grey,
    paddingVertical: hp('1%'),
    letterSpacing: 2,
    paddingLeft:wp('1%')
  },
  talignStyle: {
    justifyContent: 'flex-start',
  },
  labelStyle: {
    fontSize: 12,
    color: colors.labelColor.grey,
  },
  viewStyle: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'flex-start',
  },
  subViewStyle: {
    paddingBottom: hp('1%'),
  },
  optionButtonStyle: {
    paddingVertical: hp('1%'),
    justifyContent: 'center',
    alignContent: 'flex-start',
    alignItems: 'center',
  },
  optionStyle: {
    alignItems: 'flex-start',
    paddingHorizontal: wp('2%'),
  },
  buttonStyle: {
    flex: 1,
    justifyContent: 'flex-end',
    marginBottom: hp('2%'),
    marginTop: hp('18%'),
    width: wp('95%'),
    alignSelf: 'center',
  },
  buttonTextStyle: {
    fontSize: 18,
  },
  inputViewStyle: { marginHorizontal: wp(1) },
  distributorNameStyle:{
    paddingLeft:wp('1%')
  }
});

export default PaymentForm;
