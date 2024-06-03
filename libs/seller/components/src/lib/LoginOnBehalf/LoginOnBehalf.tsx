import React, { useEffect, useState } from 'react';
import { TextInput, View } from 'react-native';
import { Text, Button, useTheme } from 'react-native-paper';
import EStyleSheet from 'react-native-extended-stylesheet';
import LinearGradient from 'react-native-linear-gradient';
import { AlertMessage } from '../AlertMessage';
import Header from './Header';
import { useLinkTo, useNavigation } from '@react-navigation/native';
import { AnalyticsService } from '@zonofi/seller-utilities';
import {
  clearSession,
  dispatch,
  getWorkspace,
  removeEvents,
  updateSelectedPrincipal,
  useAppSelector,
  useLazyGetWorkspaceQuery,
  useLoginOnBehalfMutation,
} from '@zonofi/seller-rtk-store';
import { ALL_ROUTES } from '@zonofi/shared';
import { isWeb } from '@zonofi/common';

const isWebPlatform = isWeb();
const MOBILE_DIGITS = 10;

const LoginOnBehalf = () => {
  const channelId = useAppSelector(getWorkspace).channels.find(
    (x) => x.isDefault
  )?.id;
  const [onLoginOnBehalf, response] = useLoginOnBehalfMutation();
  const [phone, setPhone] = useState('');
  const [phoneCountryCode, setPhoneCountryCode] = useState('91');
  const [warning, setWarning] = useState(false);
  const theme = useTheme();
  const linkTo = useLinkTo();
  const { fonts } = theme;
  const [disabled, setDisabled] = useState(true);
  const navigation = useNavigation();
  const [fetchWorkspace, workspaceResponse] = useLazyGetWorkspaceQuery();

  const formatPhoneCountryCode = (phone, countryCode) => {
    return countryCode.length < 3
      ? `0${countryCode}${phone}`
      : `${countryCode}${phone}`;
  };

  const formatPhone = (rawPhone) => {
    let phone = rawPhone.match(/\d+/g) || [];
    phone = phone[0] || '';
    if (phone.length >= MOBILE_DIGITS) {
      phone = phone.substring(0, MOBILE_DIGITS);
    }
    setPhone(phone);
    setWarning(false);
  };

  const onLoginPress = async () => {
    AnalyticsService.logEvent({
      category: 'Registration',
      action: 'mobilenum_sent',
    });
    if (phone.length !== 10) {
      setWarning(true);
      AlertMessage(
        'INCORRECT NUMBER',
        'The number you have entered is incorrect, Please try again...'
      );
    } else {
      setDisabled(true);
      await onLoginSubmit(formatPhoneCountryCode(phone, phoneCountryCode));
    }
  };

  const onLoginSubmit = async (mobile) => {
    // await onLoginOnBehalf({ mobile: mobile });
  };

  useEffect(() => {
    if (response.isSuccess && channelId) {
      fetchWorkspace();
    } else if (response.isError) {
      AlertMessage(
        'INCORRECT NUMBER',
        'The number you have entered is incorrect, Please try again...'
      );
    }
  }, [response]);

  useEffect(() => {
    if (workspaceResponse.isSuccess && workspaceResponse.data) {
      if (isWebPlatform) {
        dispatch(clearSession);
        dispatch(
          updateSelectedPrincipal({
            customerName: '',
            id: '',
            workspaceId: '',
          })
        );
        linkTo(ALL_ROUTES.HOME_PAGE.path);
        dispatch(removeEvents());
      } else if (!isWebPlatform) {
        linkTo('/admin');
      }
    }
  }, [workspaceResponse]);

  const renderLoginForm = () => {
    const isLoginButtonDisabled = false; // phone.length !== 10;
    // Adding outline throws error on mobile device.
    const phoneInputStyle = isWebPlatform ? { outline: 'none' } : {};

    const warningBorder = warning ? { borderColor: '#e85b49' } : {};

    return (
      <View style={styles.form}>
        <Text
          style={[
            fonts.regular,
            // fontSize.p2,
            { color: 'white', textAlign: 'center' },
          ]}
        >
          Let’s get started!
        </Text>
        <View style={[styles.formInput, warningBorder]}>
          <Text
          // style={[
          // fonts.rgular, fontSize.p1, { color: colors.textColor2 }]}
          >
            Mobile number
          </Text>
          <View style={{ flexDirection: 'row' }}>
            <Text
              style={[styles.formInputCode, fonts.regular, { color: 'white' }]}
            >
              {`+${phoneCountryCode} `}
            </Text>
            <TextInput
              style={[styles.formInputPhone, phoneInputStyle, fonts.regular]}
              autoFocus
              // placeholder="Enter your 10 digit mobile number"
              value={phone}
              onChangeText={(phone) => formatPhone(phone)}
              keyboardType={'numeric'}
            />
          </View>
        </View>

        <LinearGradient
          colors={['#50c9ff', '#007ab2']}
          start={{ y: 0.0, x: 0.0 }}
          end={{ y: 0.0, x: 1.0 }}
          style={styles.linearGradient}
        >
          <Button
            uppercase={false}
            style={[styles.loginButton]}
            onPress={() => {
              onLoginPress();
            }}
          >
            <Text
              style={[
                // fonts.semiBold,
                // fontSize.p2,
                { color: 'white', letterSpacing: 0 },
              ]}
            >
              Login
            </Text>
          </Button>
        </LinearGradient>
      </View>
    );
  };

  return (
    <View>
      <Header goBack={() => navigation.goBack()} />
      <View
        style={{
          alignItems: 'center',
        }}
      >
        {renderLoginForm()}
      </View>
    </View>
  );
};

const styles = EStyleSheet.create({
  logo: {
    width: '82rem',
    height: '80rem',
    marginTop: !isWebPlatform ? '60rem' : '30rem',
  },
  linearGradient: {
    // flex: 1,
    borderRadius: '5rem',
    marginTop: '40rem',
  },
  title: {
    fontSize: '60rem',
    marginTop: '-5rem',
    fontWeight: '100',
  },
  subTitleView: {
    marginVertical: '20rem',
  },
  subTitleText: {
    lineHeight: '26rem',
    textAlign: 'center',
  },
  mobileNumberView: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: isWebPlatform ? '5rem' : 0,
  },
  editButton: {
    width: '47rem',
    backgroundColor: '#4a4c58',
    height: '22rem',
    borderRadius: '4rem',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: '5rem',
  },
  editTextStyle: {
    alignItems: 'center',
    justifyContent: 'center',
    letterSpacing: '1.2rem',
    lineHeight: '22rem',
  },
  form: {
    marginTop: '60rem',
    alignItems: 'center',
  },
  topform: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: '15rem',
  },
  formInput: {
    marginTop: '20rem',
    marginBottom: '15rem',
    paddingLeft: '11rem',
    paddingTop: '5rem',
    height: '70rem',
    width: '363rem',
    borderColor: '#3e454a',
    borderWidth: '1.5rem',
    borderRadius: '6rem',
  },
  formInputCode: {
    textAlignVertical: 'center', // This works only on mobile
    marginTop: !isWebPlatform ? '-6rem' : '6rem',
    fontSize: '28rem',
    paddingVertical: 0,
  },
  formInputPhone: {
    fontSize: '28rem',
    paddingLeft: '10rem',
    marginTop: !isWebPlatform ? '-6rem' : '6rem',
    color: '#fff',
    width: '100%',
    paddingVertical: 0,
  },
  loginButton: {
    // marginTop: 84,
    width: '360rem',
    height: '56rem',
    borderRadius: '6rem',
    justifyContent: 'center',
  },
  OTPModalBackground: {
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    paddingBottom: 20,
  },
  OTPModal: {
    borderRadius: 6,
    width: '50%',
    //height: '60%',
    margin: 'auto',
    backgroundColor: 'rgba(52, 52, 52, 1)',
    shadowColor: '#000',
    paddingBottom: 30,
    paddingTop: 30,
  },
  formSingleLine: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  formHelperText: {
    marginTop: 15,
    textAlignVertical: 'center',
  },
  healpertxt: {
    color: '#98a5ac',
  },
  formResendButton: {
    height: 20,
  },
  otpButton: {
    marginTop: '15rem',
  },
  otpBoxStyle: {
    // alignItems: 'center',
    // justifyContent: 'center',
    width: '80%',
    height: '80rem',
    marginBottom: '15rem',
  },
  otpboxcaption: {
    marginTop: '25rem',
  },
  underlineStyleBase: {
    fontSize: '28rem',
    borderWidth: 1,
    width: '70rem',
    height: '70rem',
    marginRight: '10rem',
    borderRadius: '6rem',
    marginTop: '15rem',
  },
  underlineStyleHighLighted: {
    borderColor: '#eb7554',
  },
  resendView: {
    flexDirection: 'row',
    // marginVertical: '15rem',
    alignItems: 'center',
  },
  resendTextStyle: {
    color: '#64e6ba',
    textAlign: 'center',
  },
  checkboxView: {
    width: '22rem',
    height: '22rem',
    borderRadius: '4rem',
    borderWidth: '2rem',
    borderColor: '#98a5ac',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: '5rem',
    // backgroundColor: Colors.white,
  },
  readAndAgreedText: {
    fontSize: '14rem',
    lineHeight: '20rem',
    color: '#98a5ac',
    fontFamily: 'FiraSans-Regular',
    paddingRight: '5rem',
  },
  termsText: {
    fontSize: '14rem',
    lineHeight: '20rem',
    color: '#34aa54',
    fontFamily: 'FiraSans-Regular',
    //textDecorationLine: "underline"
  },
  codeFiledRoot: { marginTop: 10 },
  cell: {
    fontSize: '28rem',
    borderWidth: 1,
    width: '70rem',
    height: '70rem',
    lineHeight: '68rem',
    marginRight: '10rem',
    borderRadius: '6rem',
    marginBottom: '15rem',
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: '#3e454a',
    textAlign: 'center',
  },
});

export default LoginOnBehalf;
