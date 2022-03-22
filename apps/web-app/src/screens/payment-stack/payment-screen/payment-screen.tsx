import React from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  useWindowDimensions,
} from 'react-native';
import { Strings } from '@zonofi/helpers';
import { LinearBackgroundWrapper } from '@zonofi/design-system';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {
  PaymentForm,
  PaymentInfoCards,
  PayNowButton,
} from '@zonofi/payment-stack';
import { useNavigate } from 'react-router-dom';

export const PaymentScreen: React.FC = () => {
  const { width } = useWindowDimensions();
  const distubutor = 'Maxima Electrical Distributors';
  const navigate = useNavigate();
  const data = [
    {
      headerText: Strings.OVERDUE_AMOUNT,
      dataValue: 200,
    },
    {
      headerText: Strings.TOTAL_DUE,
      dataValue: 1000,
    },
  ];
  const info = [
    {
      message:
        Strings.WITH + ' 500 ' + Strings.COINS_NEAR + ' 10% ' + Strings.TRIP,
      progressBar: true,
    },
    {
      message: Strings.RUPEE_SIGN + '50 ' + Strings.CASH_BACK,
      progressBar: false,
    },
  ];

  return (
    <LinearBackgroundWrapper>
      <ScrollView>
        <PaymentForm />
        <PaymentInfoCards info={info} />
        <View style={styles.buttonStyle}>
          <PayNowButton textStyle={styles.buttonTextStyle} />
        </View>
      </ScrollView>
    </LinearBackgroundWrapper>
  );
};

const styles = StyleSheet.create({
  buttonStyle: {
    flex: 1,
    marginBottom: hp('1%'),
    marginTop: hp('15%'),
    width: wp('95%'),
    alignSelf: 'center',
  },
  buttonTextStyle: {
    fontSize: 18,
  },
});
