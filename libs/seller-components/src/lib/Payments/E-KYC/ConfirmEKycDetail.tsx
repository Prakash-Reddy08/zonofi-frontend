import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
} from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import LinearGradient from 'react-native-linear-gradient';
import { Strings } from '../constants';
import { isWeb } from '../../../Common/Utils/config';
import { useTheme } from 'react-native-paper';
import { KYCStatusEnum } from '../types/enums';
import { connect } from 'react-redux';
import { userOperations } from '../../../State/Ducks/User';
import { ekycOperations } from '../../../State/Ducks/Ekyc';

const isWebPlatform = isWeb();

const ConfirmEKycDetail = ({
  setCurrentStep,
  workspaceId,
  submitEkycDetails,
  ekycData,
  setDetailsCompleted,
}) => {
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  const styles = makeStyles(colors);
  const [pan, setPan] = useState('');
  const [aadhar, setAadhar] = useState('');
  const [bank, setBank] = useState('');
  const [ifsc, setIfsc] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setPan(getKycData(KYCStatusEnum.PAN)?.panNumber);
    setAadhar(getKycData(KYCStatusEnum.AADHAR)?.aadharNumber);
    setBank(getKycData(KYCStatusEnum.BANK)?.bankAccountNumber);
    setIfsc(getKycData(KYCStatusEnum.BANK)?.IFSCCode);
  }, [ekycData]);

  const getKycData = (type) => {
    const data = ekycData?.kycSteps;
    const panObj = data?.filter((item) => item?.kycStepType === type);
    return panObj?.[0];
  };

  const submitDetails = async () => {
    setIsLoading(true);
    const payloadObj = {
      workspaceId: workspaceId,
    };
    const response = await submitEkycDetails(payloadObj);
    if (response.status === 200) {
      setDetailsCompleted(true);
      setIsLoading(false);
    } else {
      console.log('Error in posting kyc details');
    }
  };
  const detailField = (label, value, stepValue) => {
    return (
      <View style={styles.detailField}>
        <View style={styles.viewInput}>
          <View style={{ width: '90%' }}>
            <Text style={styles.detailsText}>{label}</Text>
            <TextInput
              style={styles.textInput}
              value={value}
              editable={false}
            />
          </View>
          <View style={{ width: '10%' }}>
            <TouchableOpacity onPress={() => setCurrentStep(stepValue)}>
              <Text style={styles.editText}>{Strings.EDIT_TEXT}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  };
  return (
    <View style={styles.ConfirmEKycDetailContainer}>
      <View style={styles.confirmEkycInfo}>
        <Text style={styles.detailsTitle}>{Strings.CONFIRM_DETAILS_TEXT}</Text>
        <Text style={styles.detailsSubText}>
          {Strings.CONFIRM_DETAILS_TEXT}
        </Text>
      </View>
      {detailField(Strings.PANCARD_NUMBER_PLACEHOLDER, pan, 0)}
      {detailField(Strings.AADHARCARD_NUMBER_PLACEHOLDER, aadhar, 1)}
      {detailField(Strings.BANK_ACCOUNT_PLACEHOLDER, bank, 2)}
      {detailField(Strings.IFSC_CODE, ifsc, 2)}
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
            submitDetails();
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
            {Strings.SUBMIT}
          </Text>
        </TouchableOpacity>
      </LinearGradient>
    </View>
  );
};

const makeStyles = (colors: any) =>
  EStyleSheet.create({
    ConfirmEKycDetailContainer: {
      display: 'flex',
      flexDirection: 'column',
      marginTop: '40rem',
      width: isWebPlatform ? '22%' : '90%',
      paddingBottom: '8%',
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
    detailsTitle: {
      color: colors.white,
      fontSize: '18rem',
      lineHeight: '21rem',
      letterSpacing: 0,
      opacity: 1,
      textAlign: 'center',
    },
    detailsSubText: {
      color: colors.textColor2,
      letterSpacing: 0,
      opacity: 1,
      textAlign: 'center',
      fontSize: '10rem',
      lineHeight: '30rem',
    },
    detailsText: {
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
      width: '100%',
      borderWidth: 1,
      borderRadius: 6,
      marginTop: '10rem',
      padding: '5rem',
      justifyContent: 'space-between',
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
    },
    textInput: {
      color: colors.white,
      letterSpacing: 0,
      opacity: 1,
      fontSize: '20rem',
      lineHeight: '24rem',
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
    editText: {
      color: colors.textColor6,
      letterSpacing: 0,
      opacity: 1,
      fontSize: '12rem',
      lineHeight: '14rem',
      fontWeight: 'bold',
    },
    detailField: {
      marginBottom: '10rem',
    },
    confirmEkycInfo: {
      display: 'flex',
      marginBottom: '30rem',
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
  submitEkycDetails: ekycOperations.submitEkycDetails,
};

export default connect(mapStateToProps, mapDispatchToProps)(ConfirmEKycDetail);
