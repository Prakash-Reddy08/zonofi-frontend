import React, { useContext } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import LinearGradient from 'react-native-linear-gradient';
import {
  SendPaymentsIcon,
  PaymentsMethod,
  Group,
  BonusPoints,
} from '../../Icons';
import { Strings } from '../../Payments';
import { ALL_ROUTES, ThemeContext, isWeb } from '@zonofi/shared';
import { useTheme } from 'react-native-paper';
import { useNavigate } from 'react-router-dom';
import { Button } from 'react-native-paper';

const iconView = {
  width: 51,
  height: 35,
};

const isWebPlatform = isWeb();
const GetStarted = () => {
  const theme1 = useTheme() as any;
  const { colors, fonts, fontSize } = theme1;
  const styles = makeStyles(colors);
  const navigate = useNavigate();
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const handleClick = () => {
    // navigate(ALL_ROUTES.EKYC_DETAILS.path);
  };

  const getStartedButton = () => {
    return (
      <LinearGradient
        colors={['#4481B4', '#22415A']}
        style={styles.gradientContainer}
      >
        <Button
          uppercase={false}
          onPress={() => handleClick()}
          style={styles.buttonContainer}
        >
          <Text style={styles.text}>{Strings.GET_STARTED}</Text>
        </Button>
      </LinearGradient>
    );
  };

  const singleStep = (children, text) => {
    return (
      <View style={styles.singleStepContainer}>
        <View>{children}</View>
        <Text
          style={[
            styles.singleStepTitle,
            {
              color: theme.text.primary,
              fontFamily: theme.fontConfig.semiBold.fontFamily,
            },
          ]}
        >
          {text}
        </Text>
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
        <Text
          style={[
            styles.headerTitle,
            {
              color: theme.text.primary,
              fontFamily: theme.fontConfig.semiBold.fontFamily,
            },
          ]}
        >
          {Strings.GET_STARTED_HEADER}
        </Text>
        <Text
          style={[
            styles.headerSubTitle,
            {
              color: theme.text.primary,
              fontFamily: theme.fontConfig.regular.fontFamily,
            },
          ]}
        >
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
      opacity: 1,
      textAlign: 'left',
      width: '75%',
      fontSize: '14rem',
      lineHeight: '17rem',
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
      textAlign: 'center',
      fontSize: '14rem',
      lineHeight: '22rem',
      letterSpacing: 0,
      marginTop: '17.3rem',
      width: '50',
    },
    headerTitle: {
      fontSize: 18,
      marginBottom: 3,
      opacity: 1,
      textAlign: 'center',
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
    gradientContainer: {
      height: 33,
      borderRadius: 6,
      justifyContent: 'center',
    },
    buttonContainer: {
      height: 33,
      borderRadius: 6,
      justifyContent: 'center',
    },
    text: {
      fontSize: 12,
      fontFamily: 'Fira Sans, SemiBold',
      color: '#FFFFFF',
    },
  });

export default GetStarted;
