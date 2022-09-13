import React, { useState, useEffect } from 'react';
import { TextInput, View, Image, TouchableOpacity } from 'react-native';
import { Text, Button, useTheme } from 'react-native-paper';
import EStyleSheet from 'react-native-extended-stylesheet';
// import OTPInputView from '@twotalltotems/react-native-otp-input';
import LinearGradient from 'react-native-linear-gradient';
//todo
import {
  Ionicons,
  MaterialIcons,
  MaterialCommunityIcons,
} from '@expo/vector-icons';
import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';
import { isWeb, AnalyticsService } from '@zonofi/seller-helpers';
import Logo from '../../Assets/ZonoLogoSimple.png';
import { AlertMessage } from '../AlertMessage';
import { useLinkTo } from '@react-navigation/native';
import CountDown from 'react-native-countdown-component';
import OTP from './OTP.web';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

const isWebPlatform = isWeb();
const MOBILE_DIGITS = 10;
const CELL_COUNT = 4;

export default ({
  onLoginSubmit,
  onOTPSubmit,
  onEditPhoneNumber,
  onResendOTP,
  showOTPForm,
  isLoading,
  receivedOTP,
  errorMessage,
  timeLeft,
  failedCounts,
  loginType,
  loginAttemptsMessage,
  resendAttemptsCount,
}) => {
  const [phone, setPhone] = useState('');
  const [phoneCountryCode, setPhoneCountryCode] = useState('91');
  const [warning, setWarning] = useState(false);
  const [otp, setOTP] = useState('');
  const [value, setValue] = useState('');
  const ref = useBlurOnFulfill({ value, cellCount: CELL_COUNT });
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value,
    setValue,
  });
  const theme = useTheme();
  //@ts-ignore
  const { colors, fonts, fontSize } = theme;
  const linkTo = useLinkTo();
  const [visible, setVisible] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const showModal = () => setVisible(true);
  const [counter, SetCounter] = useState(180); // Set here your own timer configurable
  const [random, SetRandom] = useState(Math.random());
  const [disabled, setDisabled] = useState(true);
  const hideOTPForm = () => {
    onEditPhoneNumber();
    setVisible(false);
  };

  useEffect(() => {
    if (showOTPForm) {
      showModal();
    }
    if (timeLeft) {
      setDisabled(false);
    }
  }, [showOTPForm, timeLeft]);

  useEffect(() => {
    setDisabled(true);
  }, [failedCounts]);

  useEffect(() => {}, [resendAttemptsCount]);

  useEffect(() => {
    if (receivedOTP) {
      SetCounter(180);
      setDisabled(true);
      setValue(`${receivedOTP}`);
    }
  }, [receivedOTP, counter]);

  const formatPhoneCountryCode = (phone, countryCode) => {
    return countryCode.length < 3
      ? `0${countryCode}${phone}`
      : `${countryCode}${phone}`;
  };

  const renderLogo = () => (
    <Image
      style={styles.logo}
      //@ts-ignore
      source={Logo}
    />
  );

  const renderTitle = () => (
    <Text
      style={[
        styles.title,
        fonts.regular,
        {
          //@ts-ignore
          color: colors.white,
        },
      ]}
    >
      ZONO
    </Text>
  );

  const renderSubTitle = () => (
    <View style={styles.subTitleView}>
      <Text
        style={[
          styles.subTitleText,
          fonts.regular,
          fontSize.p2,
          //@ts-ignore
          { color: colors.white },
        ]}
      >
        Start collecting payments digitally
      </Text>
      {/* <Text
        style={[
          styles.subTitleText,
          fonts.regular,
          fontSize.p2,
          { color: colors.white },
        ]}>
        ऑर्डर्स की जानकारी प्राप्त करें
      </Text> */}
    </View>
  );

  const formatPhone = (rawPhone) => {
    let phone = rawPhone.match(/\d+/g) || [];
    phone = phone[0] || '';
    if (phone.length >= MOBILE_DIGITS) {
      phone = phone.substring(0, MOBILE_DIGITS);
    }
    setPhone(phone);
    setWarning(false);
  };

  const onLoginPress = () => {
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
      onLoginSubmit(formatPhoneCountryCode(phone, phoneCountryCode));
    }
  };

  const handleReadMore = () => {
    // writeSessionData({
    //   param: 'isTerms',
    //   value: true,
    // });
    linkTo('/termsAndConditions');
    // props.navigation.navigate('TermsAndConditions');
  };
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
            fontSize.p2,
            //@ts-ignore
            { color: colors.white, textAlign: 'center' },
          ]}
        >
          Let’s get started!
        </Text>
        {/* <Text
          style={[styles.fieldtitle, theme.fonts.semiBold, theme.fontSize.p3]}>
          {' '}
          Enter your Mobile Number to get started{' '}
        </Text> */}
        <View style={[styles.formInput, warningBorder]}>
          <Text
            //@ts-ignore
            style={[fonts.rgular, fontSize.p1, { color: colors.textColor2 }]}
          >
            Mobile number
          </Text>
          <View style={{ flexDirection: 'row' }}>
            <Text
              style={[
                styles.formInputCode,
                fonts.regular,
                //@ts-ignore
                { color: colors.white },
              ]}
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
        <Text
          style={[
            fonts.regular,
            fontSize.p1,
            { color: '#9295a5', textAlign: 'center' },
          ]}
        >
          {' '}
          A 4 digit OTP will be sent to your phone
        </Text>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            padding: 15,
          }}
        >
          <TouchableOpacity
            style={[
              styles.checkboxView,
              {
                backgroundColor: acceptTerms ? '#34aa54' : '#272d31',
              },
            ]}
            onPress={() => {
              setAcceptTerms(!acceptTerms);
            }}
          >
            {acceptTerms ? (
              <Icon
                type="ionicon"
                // type="ionicon"
                name="checkmark"
                size={16}
                iconStyle={{
                  color: 'white',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              />
            ) : null}
          </TouchableOpacity>
          <Text style={styles.readAndAgreedText}>I accept the</Text>
          {isWeb() ? (
            <a
              style={{
                fontSize: 14,
                // lineHeight: 20,
                color: '#34aa54',
                fontFamily: 'FiraSans-Regular',
                textDecorationLine: 'none',
              }}
              href="https://www.zonoapp.com/terms-of-use.html"
              target="_blank"
            >
              Terms and condition
            </a>
          ) : (
            <TouchableOpacity onPress={handleReadMore}>
              <Text style={styles.termsText}>Terms and Conditions</Text>
            </TouchableOpacity>
          )}
          <Text style={styles.readAndAgreedText}> of Zono</Text>
        </View>
        {acceptTerms ? (
          <LinearGradient
            colors={['#50c9ff', '#007ab2']}
            start={{ y: 0.0, x: 0.0 }}
            end={{ y: 0.0, x: 1.0 }}
            style={styles.linearGradient}
          >
            <Button
              uppercase={false}
              style={[styles.loginButton]}
              disabled={isLoginButtonDisabled}
              onPress={() => {
                if (acceptTerms) {
                  onLoginPress();
                } else {
                  AlertMessage(
                    'Accept the terms',
                    'Please accept the terms to proceed'
                  );
                }
              }}
            >
              <Text
                style={[
                  //@ts-ignore
                  fonts.semiBold,
                  fontSize.p2,
                  //@ts-ignore
                  { color: colors.white, letterSpacing: 0 },
                ]}
              >
                Login
              </Text>
            </Button>
          </LinearGradient>
        ) : (
          <View style={styles.linearGradient}>
            <Button
              uppercase={false}
              disabled
              style={[styles.loginButton, { backgroundColor: 'grey' }]}
            >
              <Text
                style={[
                  //@ts-ignore
                  fonts.semiBold,
                  fontSize.p2,
                  //@ts-ignore
                  { color: colors.white, letterSpacing: 0 },
                ]}
              >
                Login
              </Text>
            </Button>
          </View>
        )}
      </View>
    );
  };

  const renderEditIcon = () => {
    return (
      <TouchableOpacity onPress={hideOTPForm} style={styles.editButton}>
        <Text
          style={[
            styles.editTextStyle,
            //@ts-ignore
            fonts.semiBold,
            fontSize.p0,
            //@ts-ignore
            { color: colors.textColor2 },
          ]}
        >
          EDIT
        </Text>
      </TouchableOpacity>
    );
  };

  const onVerifyOTP = () => {
    onOTPSubmit({
      mobile: formatPhoneCountryCode(phone, phoneCountryCode),
      otp: value,
    });
    AnalyticsService.logEvent({
      category: 'Registration',
      action: 'otp_verified',
    });
  };

  const renderErrorMessage = (errMessage) => {
    return (
      <View
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          flexDirection: 'column',
        }}
      >
        <Text
          numberOfLines={3}
          style={{
            fontSize: 12,
            //@ts-ignore
            color: colors.white,
            letterSpacing: 0,
            textAlign: 'center',
          }}
        >
          {errMessage.split('.')[0]}.
        </Text>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Text
            numberOfLines={3}
            style={{
              fontSize: 12,
              //@ts-ignore
              color: colors.white,
              letterSpacing: 0,
              textAlign: 'center',
              paddingRight: 5,
            }}
          >
            {errMessage.split('.')[1]}.
          </Text>
          <Icon
            type="material-community"
            name="information-outline"
            size={25}
            color="#50c9ff"
            style={{ marginRight: 18 }}
          />
        </View>
      </View>
    );
  };

  const renderCountDownTimer = () => {
    return (
      <View
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          flexDirection: 'column',
        }}
      >
        <CountDown
          key={random}
          until={counter}
          size={15}
          onFinish={() => setDisabled(() => false)}
          // style={{backgroundColor:"red"}}
          separatorStyle={{ color: 'white', marginTop: -4 }}
          digitStyle={{
            //@ts-ignore
            backgroundImage: 'linear-gradient(to bottom, #21222b, #21222b)',
            height: null,
            width: null,
          }}
          digitTxtStyle={{ color: 'white' }}
          timeToShow={['M', 'S']}
          showSeparator
          timeLabels={{ m: '', s: '' }}
        />
        <Text
          numberOfLines={3}
          style={{
            fontSize: 12,
            //@ts-ignore
            color: colors.white,
            letterSpacing: 0,
            textAlign: 'center',
          }}
        >
          {'(OTP will get expired in 3 minutes)'}
        </Text>
      </View>
    );
  };

  const renderResendCode = () => {
    return (
      <TouchableOpacity
        style={styles.resendView}
        onPress={() => {
          setDisabled(true);
          onResendOTP(formatPhoneCountryCode(phone, phoneCountryCode));
        }}
      >
        <Text style={[fonts.regular, fontSize.p1, styles.resendTextStyle]}>
          Resend Code
        </Text>
        <Icon
          type="material"
          name="refresh"
          style={{
            color: '#64e6ba',
            fontSize: 22,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        />
      </TouchableOpacity>
    );
  };

  console.log(
    'timeLeft',
    timeLeft,
    failedCounts,
    errorMessage,
    disabled,
    loginType,
    resendAttemptsCount
  );

  const renderOTPForm = () => {
    const isButtonDisabled =
      value.length !== 4 ||
      timeLeft.length !== 0 ||
      (resendAttemptsCount === 1 && !disabled);
    const outlineNone = isWebPlatform ? { outline: 'none' } : {};
    const isResendCode =
      timeLeft.length === 0 && !disabled && resendAttemptsCount !== 1;
    const isLoginAttemptsMessage =
      failedCounts < 3 && timeLeft.length === 0 && resendAttemptsCount !== 1;
    return (
      <View style={[styles.topform]}>
        <Text
          //@ts-ignore
          style={[fonts.regular, fontSize.p1, { color: colors.textColor2 }]}
        >
          We sent you a code on
        </Text>
        <View style={styles.mobileNumberView}>
          <Text style={[fonts.regular, fontSize.h4]}>
            {`+${phoneCountryCode} ${phone} `}
          </Text>
          {renderEditIcon()}
        </View>
        <View style={[styles.formSingleLine]}>
          <Text
            style={[
              styles.otpboxcaption,
              fontSize.p1,
              //@ts-ignore
              { color: colors.textColor2 },
            ]}
          >
            Enter the 4 digit code below
          </Text>
        </View>
        <View>
          {isWebPlatform ? (
            <OTP value={value} setValue={setValue} />
          ) : (
            <CodeField
              ref={ref}
              {...props}
              value={value}
              onChangeText={setValue}
              cellCount={CELL_COUNT}
              rootStyle={styles.codeFiledRoot}
              keyboardType="number-pad"
              textContentType="oneTimeCode"
              autoFocus={true}
              onFocus={() => {
                console.log('219392163');
              }}
              renderCell={({ index, symbol, isFocused }) => (
                <Text
                  key={index}
                  style={[styles.cell, isFocused && styles.focusCell]}
                  onLayout={getCellOnLayoutHandler(index)}
                >
                  {symbol || (isFocused ? <Cursor /> : null)}
                </Text>
              )}
            />
          )}
        </View>
        {resendAttemptsCount === 1 &&
          !disabled &&
          renderErrorMessage(
            'You have reached the maximum number of OTP attempts. Kindly retry after 20 minutes'
          )}
        {isLoginAttemptsMessage && (
          <View style={{ justifyContent: 'center', alignItems: 'center' }}>
            <Text
              numberOfLines={3}
              style={{
                fontSize: 12,
                //@ts-ignore
                color: colors.white,
                letterSpacing: 0,
                textAlign: 'center',
              }}
            >
              {loginAttemptsMessage}
            </Text>
          </View>
        )}
        {timeLeft.length !== 0 ? renderErrorMessage(errorMessage) : null}
        {disabled && renderCountDownTimer()}
        {isResendCode && renderResendCode()}
        {isButtonDisabled ? (
          <View style={styles.linearGradient}>
            <Button
              uppercase={false}
              style={[styles.loginButton, { backgroundColor: 'grey' }]}
            >
              <Text
                style={[
                  //@ts-ignore
                  fonts.semiBold,
                  fontSize.p2,
                  //@ts-ignore
                  { color: colors.white, letterSpacing: 0 },
                ]}
              >
                Confirm OTP
              </Text>
            </Button>
          </View>
        ) : (
          <LinearGradient
            colors={['#50c9ff', '#007ab2']}
            start={{ y: 0.0, x: 0.0 }}
            end={{ y: 0.0, x: 1.0 }}
            style={[styles.linearGradient, styles.otpButton]}
          >
            <Button
              uppercase={false}
              style={styles.loginButton}
              onPress={onVerifyOTP}
            >
              <Text
                style={[
                  //@ts-ignore
                  fonts.semiBold,
                  fontSize.p2,
                  //@ts-ignore
                  { color: colors.white, letterSpacing: 0 },
                ]}
              >
                Confirm OTP
              </Text>
            </Button>
          </LinearGradient>
        )}
      </View>
    );
  };

  // const renderOTPModal = () => {
  //   return (
  //     <Modal
  //       visible={visible}
  //       onDismiss={hideOTPForm}
  //       animationType="fade"
  //       transparent={true}>
  //       <View style={styles.OTPModalBackground}>
  //         <View style={styles.OTPModal}>{renderOTPForm()}</View>
  //       </View>
  //     </Modal>
  //   );
  // };

  return (
    <KeyboardAwareScrollView
      extraScrollHeight={100} // (when scroll)to have extra height between keyboard and text input
      enableOnAndroid={true}
      extraHeight={!showOTPForm ? 147 : 90} // make some height so the keyboard wont cover other component
      // contentContainerStyle={{flexGrow: 1}}// make the scrollView full screen
    >
      <View
        style={{
          alignItems: 'center',
        }}
      >
        {renderLogo()}
        {/* <Icon type='ionicon' name="share-social" size={32} color="green" /> */}
        {!showOTPForm && renderTitle()}
        {showOTPForm && renderSubTitle()}
        {!showOTPForm && renderLoginForm()}
        {showOTPForm && renderOTPForm()}
        {/* {isWebPlatform && renderOTPModal()} */}
        {/* {isLoading && <LoadingOverlay />} */}
      </View>
    </KeyboardAwareScrollView>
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
  focusCell: {
    borderColor: '#eb7554',
  },
});
