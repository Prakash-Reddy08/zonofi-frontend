import React, {useEffect, useState} from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import SubmitSummary from '../../../Common/Components/Icons/SubmitSummary';
import Watch from '../../../Common/Components/Icons/Watch';
import FailedSummary from '../../../Common/Components/Icons/FailedSummary';
import Correct from '../../../Common/Components/Icons/Correct';
import LinearGradient from 'react-native-linear-gradient';
import Incorrect from '../../../Common/Components/Icons/Incorrect';
import SuccessSummary from '../../../Common/Components/Icons/SuccessSummary';
import {Strings} from '../constants';
import {useLinkTo, useNavigation} from '@react-navigation/native';
import {isWeb} from '../../../Common/Utils/config';
import {useTheme} from 'react-native-paper';
import {connect} from 'react-redux';
import {ekycOperations} from '../../../State/Ducks/Ekyc';
import {userOperations} from '../../../State/Ducks/User';
import {workspacesOperations} from '../../../State/Ducks/Workspaces';
import {KYCStatusEnum, KYCStepStatusEnum} from '../types/enums';

const isWebPlatform = isWeb();

const EKycSummary = ({
  setDetailsCompleted,
  setCurrentStep,
  ekycData,
  workspaceData,
}) => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isFailed, setIsFailed] = useState(false);
  const [failedItem, setFailedItem] = useState('');
  const [pan, setPan] = useState('');
  const [aadhar, setAadhar] = useState('');
  const [bank, setBank] = useState('');
  const linkTo = useLinkTo();
  const navigation = useNavigation();
  const theme = useTheme() as any;
  const {colors, fonts, fontSize} = theme;
  const styles = makeStyles(colors);

  useEffect(() => {
    setPan(getKycData(KYCStatusEnum.PAN)?.panNumber);
    setAadhar(getKycData(KYCStatusEnum.AADHAR)?.aadharNumber);
    setBank(getKycData(KYCStatusEnum.BANK)?.bankAccountNumber);
    setIsSubmitted(getPendingItems()?.length);
    setIsFailed(getFailedItem()?.length);
    setFailedItem(getFailedItem()?.[0]?.kycStepType);
  }, [ekycData]);

  const getKycData = type => {
    const data = ekycData?.kycSteps;
    const panObj = data?.filter(item => item?.kycStepType === type);
    return panObj?.[0];
  };

  const getPendingItems = () => {
    const data = ekycData?.kycSteps;
    const pendingItems = data?.filter(
      item => item?.kycStepStatus === KYCStepStatusEnum.PENDING,
    );
    return pendingItems;
  };

  const getFailedItem = () => {
    const data = ekycData?.kycSteps;
    const failedItems = data?.filter(
      item => item?.kycStepStatus === KYCStepStatusEnum.REJECTED,
    );
    return failedItems;
  };

  const updateFailedDetail = () => {
    switch (failedItem) {
      case KYCStatusEnum.PAN:
        return 0;
      case KYCStatusEnum.AADHAR:
        return 1;
      case KYCStatusEnum.BANK:
        return 2;
      default:
        break;
    }
  };

  const failedHandler = () => {
    setDetailsCompleted(false);
    setCurrentStep(updateFailedDetail());
  };

  const successHandler = async () => {
    //@ts-ignore
    navigation.navigate('payments', {screen: 'invoices'});
  };

  const summaryItem = summary => {
    return (
      <View style={styles.summaryRow}>
        <Watch />
        <Text style={styles.summaryText}>{summary}</Text>
      </View>
    );
  };

  const summaryFailedItem = (summary, showStatus) => {
    return (
      <View style={styles.summaryRow}>
        {showStatus ? <Incorrect /> : <Correct />}
        <Text style={styles.summaryText}>{summary}</Text>
      </View>
    );
  };

  const summaryButton = (buttonText, pressHandler) => {
    return (
      <LinearGradient
        colors={['#50c9ff', '#007ab2']}
        start={{y: 0.0, x: 0.0}}
        end={{y: 0.0, x: 1.0}}
        style={
          isWebPlatform ? styles.linearGradient : styles.linearGradientMobile
        }>
        <TouchableOpacity
          onPress={() => {
            pressHandler();
          }}
          style={styles.startButtonContainer}>
          <Text style={styles.buttonText}>{buttonText}</Text>
        </TouchableOpacity>
      </LinearGradient>
    );
  };

  const submitted = () => {
    return (
      <View style={[styles.summarySubmitContainer]}>
        <SubmitSummary width={isWebPlatform ? 275 : 200} />
        <View style={styles.summaryInfo}>
          <Text style={styles.summarySubmitTitle}>
            {Strings.SUMMARY_SUBMITTED_HEADER}
          </Text>
          <View style={styles.summaryDetails}>
            <View>
              {summaryItem(
                `${Strings.BUSINESS_NAME}: ${workspaceData?.spaceName ?? ''}`,
              )}
              {summaryItem(`${Strings.PANCARD_NUMBER_PLACEHOLDER}: ${pan}`)}
              {summaryItem(
                `${Strings.AADHARCARD_NUMBER_PLACEHOLDER}: ${aadhar}`,
              )}
              {summaryItem(`${Strings.BANK_ACCOUNT_PLACEHOLDER}: ${bank}`)}
            </View>
          </View>
        </View>
      </View>
    );
  };

  const failed = () => {
    return (
      <View style={styles.summarySubContainer}>
        <FailedSummary />
        <View style={styles.summaryInfo}>
          <View style={styles.failedSummaryInfo}>
            <Text style={styles.summaryFailedTitle}>
              {Strings.SUMMARY_FAILED_HEADER}
            </Text>
            <Text style={styles.summaryTitle}>
              Your {failedItem} number is incorrect.
            </Text>
          </View>
          <View style={styles.summaryDetails}>
            <View>
              {summaryFailedItem(
                `${Strings.BUSINESS_NAME}: ${workspaceData?.spaceName ?? ''}`,
                false,
              )}
              {summaryFailedItem(
                `${Strings.PANCARD_NUMBER_PLACEHOLDER}: ${pan}`,
                failedItem === KYCStatusEnum.PAN,
              )}
              {summaryFailedItem(
                `${Strings.AADHARCARD_NUMBER_PLACEHOLDER}: ${aadhar}`,
                failedItem === KYCStatusEnum.AADHAR,
              )}
              {summaryFailedItem(
                `${Strings.BANK_ACCOUNT_PLACEHOLDER}: ${bank}`,
                failedItem === KYCStatusEnum.BANK,
              )}
              <Text style={styles.failedText}>
                {Strings.SUMMARY_FAILED_TEXT}
              </Text>
            </View>
          </View>
        </View>
        {summaryButton(Strings.MAKE_CHANGES, failedHandler)}
      </View>
    );
  };

  const success = () => {
    return (
      <View style={styles.summarySubContainer}>
        <SuccessSummary />
        <View style={styles.summaryInfo}>
          <Text style={styles.summaryFailedTitle}>
            {Strings.SUMMARY_SUCCESS_HEADER}
          </Text>
          <View style={styles.summaryDetails}>
            <Text style={styles.failedText}>
              {Strings.SUMMARY_SUCCESS_TEXT}
            </Text>
          </View>
        </View>
        {summaryButton(Strings.GET_STARTED, successHandler)}
      </View>
    );
  };

  return (
    <View style={styles.summaryContainer}>
      {isSubmitted && !isFailed ? submitted() : isFailed ? failed() : success()}
    </View>
  );
};

const makeStyles = (colors: any) =>
  EStyleSheet.create({
    summaryContainer: {
      display: 'flex',
      justifyContent: isWebPlatform ? 'center' : 'flex-start',
      marginTop: !isWebPlatform ? '20rem' : 0,
      alignItems: 'center',
      flex: 1,
    },
    summarySubContainer: {
      display: 'flex',
      width: isWebPlatform ? '25%' : '80%',
      alignItems: 'center',
      flex: 1,
      justifyContent: isWebPlatform ? 'center' : 'flex-start',
    },
    summarySubmitContainer: {
      display: 'flex',
      width: isWebPlatform ? '25%' : '80%',
      alignItems: 'center',
    },
    summaryInfo: {
      display: 'flex',
      alignItems: 'center',
      width: '100%',
    },
    summaryDetails: {
      display: 'flex',
      width: '100%',
      alignItems: 'center',
    },
    summarySubmitTitle: {
      color: colors.white,
      letterSpacing: 0,
      opacity: 1,
      textAlign: 'center',
      fontSize: '16rem',
      lineHeight: '19rem',
      marginBottom: '16rem',
      marginTop: '14rem',
      fontWeight: 'bold',
    },
    summaryFailedTitle: {
      color: colors.white,
      letterSpacing: 0,
      opacity: 1,
      textAlign: 'center',
      fontSize: '20rem',
      lineHeight: '24rem',
      marginTop: '7.5rem',
      fontWeight: 'bold',
    },
    summaryTitle: {
      color: colors.white,
      letterSpacing: 0,
      opacity: 1,
      textAlign: 'center',
      fontSize: '16rem',
      lineHeight: '19rem',
      fontWeight: 'bold',
      marginBottom: '16rem',
      marginTop: '5rem',
    },
    summaryRow: {
      display: 'flex',
      flexDirection: 'row',
      justifyContent: 'flex-start',
      alignItems: 'center',
      marginBottom: '7rem',
    },
    summaryText: {
      color: colors.white,
      letterSpacing: 0,
      opacity: 1,
      fontSize: '14rem',
      lineHeight: '20rem',
      fontWeight: 'bold',
      marginLeft: '5rem',
    },
    failedSummaryInfo: {
      display: 'flex',
      width: '100%',
    },
    failedText: {
      color: colors.white,
      letterSpacing: 0,
      opacity: 1,
      fontSize: '12rem',
      lineHeight: '14rem',
      marginBottom: '21rem',
      marginTop: '20rem',
    },
    linearGradient: {
      borderRadius: 6,
      marginTop: '10rem',
      width: '100%',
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
      justifyContent: 'center',
      alignItems: 'center',
    },
    buttonText: {
      color: colors.white,
      fontSize: '16rem',
      fontWeight: 'bold',
    },
  });

const mapStateToProps = () => {
  const ekycData = ekycOperations.getEkycData();
  const user = userOperations.getUser();
  const workspaceData = workspacesOperations.getWorkspaceById(user.workspaceId);
  return {
    ekycData,
    workspaceData,
  };
};

export default connect(mapStateToProps, null)(EKycSummary);
