import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  useWindowDimensions,
} from 'react-native';
import { ErrorVariants, Strings, WEBROUTES } from '@zonofi/helpers';
import {
  ButtonVariants,
  colors,
  Button,
  ToastComponent,
} from '@zonofi/design-system';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

import {
  PaymentForm,
  PaymentInfoCards,
  PayNowButton,
} from '@zonofi/payment-stack';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigate } from 'react-router-dom';
//import { ScrollView } from 'react-native-gesture-handler';

export const PaymentScreen: React.FC = () => {
  const navigate = useNavigate();
  const [errorMsg, setErrorMsg] = useState('');
  const [errorType, setErrorType] = useState(ErrorVariants.DANGER);
  const [openToast, setOpenToast] = useState(false);
  const[responseStatus, setResponseStatus] = useState('');

  const navigateToPaymentScreen = () => {
    navigate(`${WEBROUTES.PAYMENT_SCREEN}`);
  };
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
    <ScrollView>
      <LinearGradient
        colors={[
          colors.blackLinearGradient.firstcolor,
          colors.blackLinearGradient.secondcolor,
        ]}
        style={{ alignItems: 'center', height: hp(100) }}
      >
        <PaymentForm />
        <PaymentInfoCards info={info} />
        <View style={styles.buttonStyle}>
          <PayNowButton
            textStyle={styles.buttonTextStyle}
            setErrorMsg={setErrorMsg}
            setErrorType={setErrorType}
            setOpenToast={setOpenToast}
            setResponseStatus ={setResponseStatus}
          />
        </View>
      </LinearGradient>
      {
        <ToastComponent
          bodyText={errorMsg}
          headerText={responseStatus}
          dismiss={() => {
            setOpenToast(false);
          }}
          trigger={openToast}
          variant={errorType}
        />
      }
    </ScrollView>
  );
};

const styles = StyleSheet.create({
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
