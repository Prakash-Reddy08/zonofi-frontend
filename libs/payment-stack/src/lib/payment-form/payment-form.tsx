import React, { useEffect, useState } from 'react';
import {
  colors,
  fontConfig,
  GradientText,
  LabelInputVariants,
  OptionsButton,
  ZlabelInput,
} from '@zonofi/design-system';
import { InputKeyboardType, Strings, isWeb } from '@zonofi/helpers';
import { View, StyleSheet, Text } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {
  getCustomerInvite,
  store,
  updatePaymentDetails,
  useLazyGetPatyBookAccountQuery,
  useLazyGetWorkSpaceDetailsByIdQuery,
} from '@zonofi/store';
import { useDispatch } from 'react-redux';

/* eslint-disable-next-line */
interface PaymentFormData {
  headerText?: string;
  dataValue: string | number;
}

// eslint-disable-next-line no-empty-pattern
export const PaymentForm: React.FC = () => {
  const [selectedAmount, setSelectedAmount] = useState('');
  const [paymentFormData, setpaymentFormData] = useState<PaymentFormData[]>([]);

  const custInviteData = getCustomerInvite(store.getState());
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
    if (selectedAmount) {
      if (custInviteData.seller && custInviteData.buyer) {
        dispatch(
          updatePaymentDetails({
            amountToPay: Number(Number(selectedAmount).toFixed(2)),
            sellerDetails: {
              id: custInviteData.seller.workspaceId,
              name: custInviteData.seller.name,
            },
            buyerDetails: {
              id: custInviteData?.buyer?.workspaceId,
              name: custInviteData?.buyer?.name,
            },
            inviteId: custInviteData?.inviteId,
          })
        );
      }
    }
  }, [selectedAmount]);

  useEffect(() => {
    if (!partyAccountData.isUninitialized && partyAccountData.isSuccess) {
      const paymentData: PaymentFormData[] = [
        {
          headerText: Strings.OVER_DUE_AMOUNT,
          dataValue: partyAccountData?.data?.overDueAmount,
        },
        {
          headerText: Strings.TOTAL_DUE_AMOUNT,
          dataValue: partyAccountData?.data?.outStandingBalance,
        },
      ];
      setpaymentFormData(paymentData);
      setSelectedAmount(paymentData[0].dataValue?.toString());
    }
  }, [partyAccountData]);

  return (
    <View style={styles.container}>
      <GradientText
        colors={[
          colors.textLinearGradientColor.firstColor,
          colors.textLinearGradientColor.secondColor,
          colors.textLinearGradientColor.thirdColor,
        ]}
        size={18}
      >
        {workSpaceDetails?.data?.spaceName}
      </GradientText>
      <View style={styles.viewStyle}>
        <Text style={styles.textStyle}>{Strings.SELECT_PAYMENT}</Text>
        <View style={styles.subViewStyle}>
          <OptionsButton
            data={paymentFormData}
            prefix={Strings.RUPEE_SIGN}
            optionWidth={wp('45%')}
            value={selectedAmount}
            setValue={setSelectedAmount}
            style={styles.optionButtonStyle}
            optionStyle={styles.oStyle}
            optionHeight={hp('8%')}
          />
        </View>
        <ZlabelInput
          variant={LabelInputVariants.label_inside}
          actionText={''}
          labelText={'Enter Payable Amount'}
          initialValue={selectedAmount}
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
            setSelectedAmount(event.toString());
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
  oStyle: {
    borderColor: colors.containerColor.color,
    borderRadius: 10,
    alignSelf: 'center',
  },
});

export default PaymentForm;
