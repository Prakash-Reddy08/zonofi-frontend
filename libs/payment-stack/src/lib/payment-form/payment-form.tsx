import React, { useEffect, useState } from 'react';
import {
  Button,
  ButtonVariants,
  colors,
  fontConfig,
  GradientText,
  LabelInputVariants,
  OptionsButton,
  ToastComponent,
  ZlabelInput,
} from '@zonofi/design-system';
import {
  InputKeyboardType,
  Strings,
  isWeb,
  ErrorVariants,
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
import { useDispatch } from 'react-redux';
import _ from 'lodash';

/* eslint-disable-next-line */
interface PaymentFormData {
  headerText?: string;
  dataValue: string | number;
}

interface PaymentFormDataProps {
  initiatePayment: () => void;
}

// eslint-disable-next-line no-empty-pattern
export const PaymentForm: React.FC = (initiatePayment) => {
  const [paymentFormData, setpaymentFormData] = useState<PaymentFormData[]>([]);

  const custInviteData = getCustomerInvite(store.getState());
  const paymentData = getPaymentState(store.getState());
  const [selectedAmount, setSelectedAmount] = useState(
    paymentData.paymentDetails?.amountToPay
  );
  const dispatch = useDispatch();

  const [getPartyAccountData, partyAccountData] =
    useLazyGetPatyBookAccountQuery();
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
    if (!_.isUndefined(selectedAmount)) {
      dispatch(
        updatePayableAmount({
          amountToPay: selectedAmount,
          canPay: true,
        })
      );
    }
  }, [selectedAmount]);
  useEffect(() => {
    if (partyAccountData.isSuccess && partyAccountData.data) {
      const paymentData: PaymentFormData[] = [
        {
          headerText: Strings.OVERDUE_AMOUNT,
          dataValue: partyAccountData?.data?.overDueAmount,
        },
        {
          headerText: Strings.TOTAL_DUE,
          dataValue: partyAccountData?.data?.outStandingBalance,
        },
      ];
      setpaymentFormData(paymentData);
    }
  }, [partyAccountData]);
  return (
    <View style={styles.container}>
      <GradientText text={workSpaceDetails?.data?.spaceName} />
      <View style={styles.viewStyle}>
        <Text style={styles.textStyle}>{Strings.SELECT_PAYMENT}</Text>
        <View style={styles.subViewStyle}>
          <OptionsButton
            data={paymentFormData}
            prefix={Strings.RUPEE_SIGN}
            optionWidth={wp('45%')}
            value={selectedAmount}
            setValue={setSelectedAmount}
            style={[
              styles.optionButtonStyle,
              { borderColor: colors.containerColor.color },
            ]}
            optionStyle={[
              styles.optionStyle,
              { borderColor: colors.containerColor.color },
            ]}
            optionHeight={hp('8%')}
          />
        </View>
        <ZlabelInput
          variant={LabelInputVariants.label_inside}
          actionText={''}
          labelText={'Enter Payable Amount'}
          initialValue={selectedAmount.toString()}
          validationRules={[]}
          prefixText={Strings.RUPEE_SIGN}
          labelTextStyle={styles.labelStyle}
          inputStyle={{
            fontSize: 16,
            lineHeight: 16,
            color: colors.zonoWhite.color,
          }}
          prefixTextStyle={{
            fontSize: 16,
            lineHeight: 16,
            color: colors.zonoWhite.color,
            margin: 0,
          }}
          keyboardType={InputKeyboardType.PHONE}
          onChangeText={(event) => {
            setSelectedAmount(Number(event));
          }}
          style={{
            borderColor: colors.containerColor.color,
            alignSelf: 'center',
            width: wp('90%'),
          }}
        />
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
    flexDirection: 'row',
    alignSelf: 'center',
    paddingBottom: hp('1%'),
  },

  optionButtonStyle: {
    paddingVertical: hp('1%'),
    justifyContent: 'center',
    alignContent: 'flex-start',
    alignItems: 'center',
  },
  optionStyle: {
    borderRadius: 10,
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
});

export default PaymentForm;
