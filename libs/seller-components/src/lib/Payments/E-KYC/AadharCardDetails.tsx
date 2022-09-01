import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  Modal,
  ActivityIndicator,
} from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import LinearGradient from 'react-native-linear-gradient';
import { BlurView } from 'expo-blur';
import OtpInput from 'react-otp-input';
import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';
import closeIcon from '../../../Assets/closeIcon.svg';
import RefreshIcon from '../../../Common/Components/Icons/RefreshIcon';
import { Strings } from '../constants';
import { AlertMessage } from '../../../Common/Components/AlertMessage';
import { isWeb } from '../../../Common/Utils/config';
import { useTheme } from 'react-native-paper';
import { connect } from 'react-redux';
import { userOperations } from '../../../State/Ducks/User';
import { ekycOperations } from '../../../State/Ducks/Ekyc';
import { FloatingTextInput } from '../../../Common/Components/FloatingTextInput';
import { KYCStatusEnum } from '../types/enums';

const isWebPlatform = isWeb();
const CELL_COUNT = 4;
const otpInput = {
  width: '4rem',
  height: '4rem',
  backgroundColor: 'transparent',
  marginRight: '0.5vw',
  borderRadius: '6px',
  marginBottom: '0.5vh',
  border: '1px solid #3e454a',
  fontSize: '1.5rem',
  color: '#ffffff',
};

const AadharCardDetails = ({
  setCurrentStep,
  workspaceId,
  getEkycDetails,
  ekycData,
  updateAadharDetails,
}) => {
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  const styles = makeStyles(colors);
  const [inputFocus, setInputFocus] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [aadharCardNo, setAadharCardNo] = useState('');
  const [otp, setOtp] = useState('');
  const [value, setValue] = useState('');
  const ref = useBlurOnFulfill({ value, cellCount: CELL_COUNT });
  const [isLoading, setIsLoading] = useState(false);
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value,
    setValue,
  });

  useEffect(() => {
    setAadharCardNo(getAadharData()?.aadharNumber);
  }, [ekycData]);

  const getAadharData = () => {
    const data = ekycData?.kycSteps;
    const aadharObj = data?.filter(
      (item) => item?.kycStepType === KYCStatusEnum.AADHAR,
    );
    return aadharObj?.[0];
  };

  const handleAadharCardNumber = (e) => {
    setAadharCardNo(e);
  };

  const aadharcardValidation = (text) => {
    let regex = Strings.AADHAR_REGEX;
    return regex.test(text);
  };

  const renderResendCode = () => {
    return (
      <TouchableOpacity
        style={styles.resendView}
        onPress={() => {
          setValue('');
        }}>
        <Text style={styles.resendTextStyle}>{Strings.RESEND_CODE}</Text>
        <RefreshIcon />
      </TouchableOpacity>
    );
  };

  const handleOTP = (otp: string) => {
    setValue(otp);
  };

  const getEkycData = async () => {
    try {
      const payload: any = {
        workspaceId: workspaceId,
        includeStep: true,
      };
      const response: any = await getEkycDetails(payload);
    } catch (error) {
      console.log('error');
    }
  };

  const saveAadharDetails = async () => {
    setIsLoading(true);
    const aadharObj = {
      workspaceId: workspaceId,
      aadharNumber: aadharCardNo,
    };
    const response = await updateAadharDetails(aadharObj);
    if (response.status === 200) {
      getEkycData();
      setIsLoading(false);
    } else {
      console.log('Error in posting aadhar details');
    }
  };

  const handleSubmit = () => {
    if (aadharcardValidation(aadharCardNo)) {
      saveAadharDetails();
    } else {
      AlertMessage(
        Strings.AADHARCARD_NUMBER_TOAST_TITLE,
        Strings.AADHARCARD_NUMBER_TOAST_TEXT,
      );
    }
  };

  const renderModal = () => {
    return (
      <Modal animationType="fade" transparent visible={showModal}>
        <BlurView intensity={100} style={styles.modalBackground}>
          <View style={isWebPlatform ? styles.modal : styles.modalMobile}>
            {isWebPlatform && (
              <TouchableOpacity
                style={styles.clearIcon}
                onPress={() => setShowModal(false)}>
                <img src={closeIcon} />
              </TouchableOpacity>
            )}
            <View
              style={
                isWebPlatform ? styles.modalContent : styles.modalContentMobile
              }>
              <Text style={styles.otpTitle}>{Strings.AADHAR_OTP_HEADER}</Text>
              <View style={styles.otpContainer}>
                <Text style={styles.otpContainerText}>
                  {Strings.AADHAR_OTP_TEXT}
                </Text>
                {isWebPlatform ? (
                  <OtpInput
                    value={value}
                    onChange={handleOTP}
                    shouldAutoFocus={true}
                    numInputs={4}
                    isInputNum={true}
                    inputStyle={otpInput}
                    focusStyle={{ border: '1px solid #FFFFFF' }}
                  />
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
                    renderCell={({ index, symbol, isFocused }) => (
                      <Text
                        key={index}
                        style={[styles.cell, isFocused && styles.focusCell]}
                        onLayout={getCellOnLayoutHandler(index)}>
                        {symbol || (isFocused ? <Cursor /> : null)}
                      </Text>
                    )}
                  />
                )}
              </View>
              {renderResendCode()}
              <LinearGradient
                colors={['#50c9ff', '#007ab2']}
                start={{ y: 0.0, x: 0.0 }}
                end={{ y: 0.0, x: 1.0 }}
                style={
                  isWebPlatform ? styles.otpButtonWeb : styles.otpButtonMobile
                }>
                <TouchableOpacity
                  onPress={() => {
                    setCurrentStep(2);
                  }}
                  style={styles.startButtonContainer}>
                  <Text style={styles.buttonText}>
                    {Strings.CONFIRM_AADHAR_OTP}
                  </Text>
                </TouchableOpacity>
              </LinearGradient>
            </View>
          </View>
        </BlurView>
      </Modal>
    );
  };

  return (
    <View style={styles.AadharCardDetailsContainer}>
      <View style={styles.aadharHeaderContainer}>
        <Text style={styles.aadharHeader}>{Strings.AADHARCARD_HEADER}</Text>
        <Text style={styles.aadharSubHeader}>
          {Strings.AADHARCARD_SUB_HEADER}
        </Text>
      </View>
      <View style={styles.aadharDetailContainer}>
        <Text style={styles.detailsTitle}>{Strings.AADHARCARD_NUMBER}</Text>
        <FloatingTextInput
          containerStyle={styles.viewInput}
          placeholderTextstyle={[
            theme.fonts.regular,
            styles.placeholderTextstyle,
          ]}
          titleActiveColor="#9295a5"
          titleInactiveColor="#9295a5"
          textInputStyles={[theme.fonts.regular, styles.textInputStyle]}
          title={Strings.AADHARCARD_NUMBER_PLACEHOLDER}
          value={aadharCardNo}
          onChangeText={(e) => handleAadharCardNumber(e)}
        />
      </View>
      <LinearGradient
        colors={isLoading ? ['#34353eaf', '#2a2a2baf'] : ['#50c9ff', '#007ab2']}
        start={{ y: 0.0, x: 0.0 }}
        end={{ y: 0.0, x: 1.0 }}
        style={
          isWebPlatform ? styles.linearGradient : styles.linearGradientMobile
        }>
        <TouchableOpacity
          disabled={isLoading}
          onPress={() => {
            handleSubmit();
          }}
          style={styles.startButtonContainer}>
          {isLoading && (
            <ActivityIndicator
              color={colors.white}
              size={'small'}
              style={{
                marginRight: 10,
              }}
            />
          )}
          <Text
            style={isLoading ? styles.buttonTextDisabled : styles.buttonText}>
            {Strings.CONTINUE_BUTTON}
          </Text>
        </TouchableOpacity>
      </LinearGradient>
      {showModal && renderModal()}
    </View>
  );
};

const makeStyles = (colors: any) =>
  EStyleSheet.create({
    AadharCardDetailsContainer: {
      display: 'flex',
      flexDirection: 'column',
      marginTop: '40rem',
      width: isWebPlatform ? '22%' : '90%',
      flex: 1,
    },
    linearGradient: {
      borderRadius: 6,
      marginTop: '10rem',
    },
    linearGradientMobile: {
      borderRadius: 6,
      bottom: '20rem',
      position: 'absolute',
      width: '100%',
    },
    startButtonContainer: {
      borderRadius: 6,
      height: '56rem',
      width: '100%',
      opacity: 1,
      display: 'flex',
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
    },
    otpButtonWeb: {
      borderRadius: 6,
      marginTop: '10rem',
      width: '60%',
    },
    otpButtonMobile: {
      borderRadius: 6,
      marginTop: '100rem',
      width: '100%',
    },
    otpContainer: {
      display: 'flex',
      alignItems: 'center',
      marginTop: !isWebPlatform ? '40rem' : 0,
    },
    otpContainerText: {
      color: colors.textColor2,
      textAlign: 'center',
      fontSize: '14rem',
      lineHeight: '30rem',
    },
    aadharHeaderContainer: {
      display: 'flex',
      marginBottom: '30rem',
    },
    aadharHeader: {
      color: colors.white,
      fontSize: '18rem',
      lineHeight: '21rem',
      letterSpacing: 0,
      opacity: 1,
      textAlign: 'center',
    },
    aadharSubHeader: {
      color: colors.textColor2,
      letterSpacing: 0,
      opacity: 1,
      textAlign: 'center',
      fontSize: '10rem',
      lineHeight: '30rem',
    },
    aadharDetailContainer: {
      marginBottom: '30rem',
    },
    detailsTitle: {
      color: colors.white,
      letterSpacing: 0,
      opacity: 1,
      fontSize: '16rem',
      lineHeight: '21rem',
    },
    otpTitle: {
      color: colors.white,
      letterSpacing: 0,
      opacity: 1,
      fontSize: '18rem',
      lineHeight: '25rem',
      textAlign: 'center',
      width: !isWebPlatform ? '70%' : '100%',
    },
    detailsSubText: {
      color: colors.textColor2,
      letterSpacing: 0,
      opacity: 1,
      textAlign: 'left',
      fontSize: '14rem',
      lineHeight: '25rem',
    },
    viewInput: {
      borderColor: colors.borderColor1,
      height: '65rem',
      borderWidth: 1,
      borderRadius: 6,
      marginTop: '10rem',
      justifyContent: 'center',
      paddingTop: '20rem',
      zIndex: 0,
    },
    textInput: {
      color: colors.white,
      letterSpacing: 0,
      opacity: 1,
      fontSize: '14rem',
      lineHeight: '25rem',
    },
    textInputStyle: {
      color: colors.white,
      letterSpacing: 0,
      opacity: 1,
      fontSize: '20rem',
      lineHeight: '24rem',
      paddingVertical: 0,
      paddingLeft: '15rem',
    },
    buttonText: {
      color: colors.white,
      fontSize: '16rem',
      fontWeight: 'bold',
    },
    buttonTextDisabled: {
      color: colors.borderColor1,
      fontSize: '16rem',
      fontWeight: 'bold',
      marginRight: 15,
    },
    modal: {
      width: '546rem',
      height: '424rem',
      margin: 'auto',
      borderRadius: 12,
      display: 'flex',
      backgroundColor: colors.surface,
    },
    modalMobile: {
      backgroundColor: colors.surface,
      margin: 'auto',
      display: 'flex',
      flex: 1,
      alignItems: 'center',
    },
    modalContent: {
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: '35rem',
      flex: 1,
      marginBottom: '80rem',
      // marginBottom: "10vh"
    },
    modalContentMobile: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      width: '90%',
      marginTop: '100rem',
      marginBottom: '80rem',
      // marginBottom: "10vh"
    },
    modalBackground: {
      width: '100%',
      height: '100%',
    },
    resendView: {
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
    },
    resendTextStyle: {
      color: colors.textColor3,
      textAlign: 'center',
    },
    clearIcon: {
      marginTop: '20rem',
      marginRight: '20rem',
      height: '32rem',
      width: '32rem',
      alignSelf: 'flex-end',
    },
    refreshIconMobile: {
      color: colors.textColor3,
      fontSize: '18rem',
      alignItems: 'center',
      marginTop: '2rem',
      justifyContent: 'center',
    },
    codeFiledRoot: { marginTop: 10 },
    cell: {
      fontSize: '28rem',
      borderWidth: 1,
      width: '70rem',
      color: colors.white,
      height: '70rem',
      lineHeight: '68rem',
      marginRight: '10rem',
      borderRadius: '6rem',
      marginBottom: '15rem',
      justifyContent: 'center',
      alignItems: 'center',
      borderColor: colors.bgColor2,
      textAlign: 'center',
    },
    focusCell: {
      borderColor: colors.white,
    },
    placeholderTextstyle: {
      marginTop: isWebPlatform ? undefined : -4,
    },
  });

const mapStateToProps = () => {
  const user = userOperations.getUser();
  const ekycData = ekycOperations.getEkycData();
  return {
    workspaceId: user.workspaceId,
    ekycData: ekycData,
  };
};

const mapDispatchToProps = {
  updateAadharDetails: ekycOperations.updateAadharDetails,
  getEkycDetails: ekycOperations.getEkycDetails,
};

export default connect(mapStateToProps, mapDispatchToProps)(AadharCardDetails);
