import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import { useLinkTo } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import { SendPaymentsIcon, PaymentsMethod, Group, BonusPoints } from '../Icons';
import { Strings } from './constants';
import { isWeb } from '@zonofi/seller-helpers';
import { useTheme } from 'react-native-paper';

const iconView = {
  width: 51,
  height: 35,
};

const isWebPlatform = isWeb();
const GetStarted = () => {
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  const styles = makeStyles(colors);
  const linkTo = useLinkTo();

  const handleClick = () => {
    linkTo('/admin/payments/ekyc/ekycDetails');
  };

  const getStartedButton = () => {
    return (
      <LinearGradient
        colors={['#50c9ff', '#007ab2']}
        start={{ y: 0.0, x: 0.0 }}
        end={{ y: 0.0, x: 1.0 }}
        style={
          isWebPlatform ? styles.linearGradient : styles.linearGradientMobile
        }
      >
        <TouchableOpacity
          onPress={() => {
            handleClick();
          }}
          style={styles.startButtonContainer}
        >
          <Text style={styles.buttonTitle}>{Strings.GET_STARTED}</Text>
        </TouchableOpacity>
      </LinearGradient>
    );
  };

  const singleStep = (children, text) => {
    return (
      <View style={styles.singleStepContainer}>
        <View>{children}</View>
        <Text style={styles.singleStepTitle}>{text}</Text>
      </View>
    );
  };
  return (
    <View style={styles.containerView}>
      <View
        style={
          isWebPlatform
            ? styles.topContainerView
            : styles.topContainerViewMobile
        }
      >
        <Text style={styles.headerTitle}>{Strings.GET_STARTED_HEADER}</Text>
        <Text style={styles.headerSubTitle}>
          {Strings.GET_STARTED_SUB_HEADER}
        </Text>
        <View style={styles.stepsContainer}>
          {singleStep(
            <SendPaymentsIcon iconView={iconView} />,
            Strings.FIRST_STEP_STRING
          )}
          {singleStep(
            <PaymentsMethod iconView={iconView} />,
            Strings.SECOND_STEP_STRING
          )}
          {singleStep(
            <BonusPoints iconView={iconView} />,
            Strings.THIRD_STEP_STRING
          )}
          {singleStep(
            <Group iconView={iconView} />,
            Strings.FOURTH_STEP_STRING
          )}
        </View>
        {isWebPlatform && getStartedButton()}
      </View>
      {!isWebPlatform && getStartedButton()}
    </View>
  );
};

const makeStyles = (colors: any) =>
  EStyleSheet.create({
    containerView: {
      display: 'flex',
      justifyContent: isWebPlatform ? 'center' : 'flex-start',
      alignItems: 'center',
      flex: 1,
    },
    singleStepTitle: {
      color: colors.white,
      opacity: 1,
      textAlign: 'left',
      width: '75%',
      fontSize: '14rem',
      lineHeight: '17rem',
      fontWeight: 'bold',
      marginLeft: '17rem',
    },
    topContainerView: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      width: '44%',
    },
    topContainerViewMobile: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      width: '95%',
      marginTop: '50rem',
    },
    buttonTitle: {
      color: colors.white,
      opacity: 1,
      textAlign: 'center',
      fontSize: '15rem',
      fontWeight: 'bold',
    },
    headerSubTitle: {
      color: colors.white,
      opacity: 1,
      textAlign: 'center',
      fontSize: '14rem',
      lineHeight: '22rem',
      fontWeight: '200',
      letterSpacing: 0,
      marginTop: '17.3rem',
      width: isWebPlatform ? '50%' : '95%',
    },
    headerTitle: {
      color: colors.white,
      opacity: 1,
      textAlign: 'center',
      fontSize: isWebPlatform ? '26rem' : '22rem',
      fontWeight: 'bold',
      letterSpacing: 0,
    },
    stepsContainer: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      marginTop: isWebPlatform ? '34rem' : '60rem',
      width: isWebPlatform ? '38%' : '70%',
    },
    singleStepContainer: {
      width: '90%',
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'flex-start',
      marginBottom: '34rem',
    },
    linearGradient: {
      borderRadius: 6,
      marginTop: '17rem',
      width: '50%',
    },
    linearGradientMobile: {
      borderRadius: 6,
      bottom: '20rem',
      position: 'absolute',
      width: '95%',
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
  });

export default GetStarted;
