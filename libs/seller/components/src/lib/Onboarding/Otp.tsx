import React, { useState, useEffect } from 'react';
import { View, TouchableOpacity, Platform } from 'react-native';
import { Text, Button, useTheme } from 'react-native-paper';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import LinearGradient from 'react-native-linear-gradient';
//todo
import Icon from 'react-native-easy-icon';
import { isWeb } from '@zonofi/seller-helpers';
import { AlertMessage } from '../AlertMessage';

// removed seller store

// import { userOperations, onBoardingOperations } from '@zonofi/seller-store';
import { connect } from 'react-redux';
import { useLinkTo } from '@react-navigation/native';
import CountDown from 'react-native-countdown-component';
import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';
import OTP from './OTPInput';
//todo
import ExistingWorkspace from './ExistingWorkspace';

const isWebPlatform = isWeb();
const CELL_COUNT = 4;

const OTPForm = () => {
  const [value, setValue] = useState('');
  const ref = useBlurOnFulfill({ value, cellCount: CELL_COUNT });
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value,
    setValue,
  });
  const [receivedOTP, setReceivedOTP] = useState('');
  const [phoneCountryCode, setPhoneCountryCode] = useState('91');
  // const [phone, setPhone] = useState(invite?.phone);
  const [counter, SetCounter] = useState(180); // Set here your own timer configurable
  const [random, SetRandom] = useState(Math.random());
  const [disabled, setDisabled] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const [timeLeft, setTimeLeft] = useState('');
  const [failedCounts, setFailedCounts] = useState(0);
  const [loginAttemptsMessage, setLoginAttemptsMessage] = useState('');
  const [resendAttemptsCount, setResendAttemptsCount] = useState(0);
  const [isWorkspaceExists, setIsWorkspaceExists] = useState(false);
  const [userData, setUserData] = useState();
  const [loginType, setLoginType] = useState('');
  const linkTo = useLinkTo();
  const theme = useTheme();
  //@ts-ignore
  const { colors, fonts, fontSize } = theme;
  const isButtonDisabled =
    value.length !== 4 ||
    timeLeft.length !== 0 ||
    isWorkspaceExists === true ||
    (resendAttemptsCount === 1 && !disabled);
  const outlineNone = isWebPlatform ? { outline: 'none' } : {};
  const isResendCode =
    timeLeft.length === 0 && !disabled && resendAttemptsCount !== 1;
  const isLoginAttemptsMessage =
    failedCounts < 3 && timeLeft.length === 0 && resendAttemptsCount !== 1;

  // useEffect(() => {
  //   console.log('phone', invite?.phone);
  //   if (invite?.phone) {
  //     setPhone(invite?.phone);
  //     //@ts-ignore
  //     sendOtp(invite?.phone);
  //   }
  // }, [invite?.phone]);

  useEffect(() => {}, [resendAttemptsCount, userData]);

  useEffect(() => {
    if (receivedOTP) {
      SetCounter(180);
      setValue(`${receivedOTP}`);
      setDisabled(true);
    }
  }, [receivedOTP, counter]);

  useEffect(() => {
    setDisabled(false);
  }, [timeLeft]);

  const sendOtp = async (mobile, type) => {
    // if (type === 'RESEND') {
    //   type = 'RESEND';
    // }
    // const response = await onSendOTP({ mobile: mobile, loginType: type });
    // console.log('response', response);
    // if (response?.payload?.status === 200) {
    //   if (response?.payload?.data?.loginAttemptsLeftmessage) {
    //     setLoginAttemptsMessage(
    //       response?.payload?.data?.loginAttemptsLeftmessage
    //     );
    //     setFailedCounts(response?.payload?.data?.attemptsLeft);
    //     setResendAttemptsCount(response?.payload?.data?.resendAttemptsLeft);
    //     setErrorMessage('');
    //     setTimeLeft('');
    //   }
    //   if (response?.payload?.data?.message) {
    //     if (loginType === 'RESEND') {
    //       if (response?.payload?.data?.resendAttemptsLeft === 0) {
    //         setLoginType('');
    //       }
    //     }
    //     setErrorMessage(response?.payload?.data?.message);
    //     setTimeLeft(response?.payload?.data?.timeLeft);
    //     // setFailedCounts(response?.payload?.data?.attemptsLeft);
    //   }
    //   if (response?.payload?.data?.otp) {
    //     setReceivedOTP(response?.payload?.data?.otp);
    //   }
    // }
  };

  const OnSubmitOtp = async () => {
    // const payload = {
    //   mobile: phone,
    //   otp: value,
    //   firstName: invite?.firstName,
    //   principalInviteId: invite?.id,
    //   workspaceDetails: {
    //     spaceName: invite?.inviteDetails?.companyName,
    //     location: invite?.inviteDetails?.location,
    //     address: invite?.inviteDetails?.physicalAddress,
    //     gstin: invite?.inviteDetails?.gstin,
    //   },
    // };
    // console.log('payload', payload, invite);
    // const response = await verifyotp(payload);
    // if (response?.status === 200) {
    //   if (response?.data?.id) {
    //     console.log('setUserData', response.data);
    //     setUserData(response);
    //   }
    //   if (response?.data?.alertMessage) {
    //     AlertMessage('INCORRECT OTP', response?.data?.alertMessage);
    //   }

    //   if (response?.data?.loginAttemptsLeftmessage) {
    //     setLoginAttemptsMessage(response?.data?.loginAttemptsLeftmessage);
    //     setResendAttemptsCount(0);
    //     setFailedCounts(response?.data?.attemptsLeft);
    //     setTimeLeft('');
    //   }

    //   if (response?.data?.message) {
    //     setErrorMessage(response?.data?.message);
    //     setTimeLeft(response?.data?.timeLeft);
    //     setFailedCounts(response?.data?.attemptsLeft);
    //   }
    //   if (response?.data?.workspaceExists) {
    //     setDisabled(false);
    //     setIsWorkspaceExists(true);
    //   } else {
    //     linkTo('/onboarding/success');
    //   }
    // }
  };

  const renderEditIcon = () => {
    return (
      <TouchableOpacity
        // onPress={() => linkTo(`/onboarding/createfirm?id=${invite?.id}`)}
        style={styles.editButton}
      >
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
          //@ts-ignore
          sendOtp('RESEND');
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

  console.log('otp', value);
  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      {/* {isWorkspaceExists ? (
        <ExistingWorkspace
          isWorkspaceExists={isWorkspaceExists}
          setIsWorkspaceExists={setIsWorkspaceExists}
          //@ts-ignore
          spaceName={userData?.data?.workspace?.spaceName}
          userData={userData}
          invite={invite}
        />
      ) : (
        <>
          <Icon
            type="material-community"
            name="message-processing-outline"
            style={{
              fontSize: 30,
            }}
            color={'white'}
          />
          <View style={[styles.topform]}>
            <Text
              style={[
                fonts.regular,
                fontSize.p1,
                {
                  //@ts-ignore
                  color: colors.textColor2,
                },
              ]}
            >
              We sent you a code on
            </Text>
            <View style={styles.mobileNumberView}>
              <Text style={[fonts.regular, fontSize.h4]}>
                {`+${phoneCountryCode} ${invite?.phone.slice(3)} `}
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
              <View style={{ ...styles.linearGradient, marginTop: 10 }}>
                <Button
                  uppercase={false}
                  // disabled={isButtonDisabled}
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
                style={[
                  styles.linearGradient,
                  styles.otpButton,
                  { marginTop: 30 },
                ]}
              >
                <Button
                  uppercase={false}
                  style={styles.loginButton}
                  disabled={isButtonDisabled}
                  onPress={OnSubmitOtp}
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
        </>
      )} */}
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
    // marginVertical: '23rem',
    alignItems: 'center',
  },
  resendTextStyle: {
    color: '#64e6ba',
    textAlign: 'center',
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
  container: {
    marginTop: 42,
    marginLeft: 20,
    marginRight: 20,
    borderRadius: 4,
    position: 'absolute',
    // overflow: 'hidden',
  },
  containerWeb: {
    marginBottom: 22,
    marginLeft: 'auto',
    marginRight: 20,
    borderRadius: 4,
    width: '492rem',
    height: '79rem',
  },
  wrapper: {
    flex: 1,
    flexDirection: 'row',
  },
  textView: {
    flexBasis: isWebPlatform ? '70%' : '77%',
  },
  title: {
    marginLeft: 10,
    marginTop: 12,
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 12,
    letterSpacing: 1.2,
    fontFamily: Platform.select({
      ios: 'FiraSans-SemiBold',
      android: 'FiraSans-SemiBold',
      web: 'Fira Sans, sans-serif',
    }),
    fontWeight: Platform.select({
      web: '600',
    }),
  },
  message: {
    fontSize: 14,
    marginTop: isWebPlatform ? 5 : -2,
    color: 'white',
    marginLeft: 10,
    marginBottom: 11,
    fontFamily: Platform.select({
      ios: 'FiraSans-Regular',
      android: 'FiraSans-Regular',
      web: 'Fira Sans, sans-serif',
    }),
    fontWeight: Platform.select({
      web: '500',
    }),
  },
  dismissView: {
    marginLeft: 'auto',
    marginRight: isWebPlatform ? 12 : 10,
    justifyContent: 'center',
  },
  dismissText: {
    color: 'white',
    textAlign: 'center',
    letterSpacing: 1.2,
    fontFamily: Platform.select({
      ios: 'FiraSans-SemiBold',
      android: 'FiraSans-SemiBold',
      web: 'Fira Sans, sans-serif',
    }),
    fontWeight: Platform.select({
      web: '600',
    }),
  },
});

const mapStateToProps = ({}, props) => {
  // let id = props.route?.params?.id ?? '';
  // console.log('mapStateToProps', id, props.route?.params);
  // const invite = onBoardingOperations.getinviteById(id);
  // console.log('mapStateToProps invite', invite);
  // return {
  //   invite: invite,
  // };
};

const mapDispatchToProps = {
  // verifyotp: onBoardingOperations.verifyotp,
  // onSendOTP: userOperations.onSendOTP,
};

export default connect(mapStateToProps, mapDispatchToProps)(OTPForm);
