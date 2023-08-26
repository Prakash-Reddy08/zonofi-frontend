import { Text, TouchableOpacity, View } from 'react-native';
import { AuthStackNavProps } from '../../navigation';
import {
  AnimatedTextInput,
  AnimatedTextInputRef,
  InputKeyboardType,
  SVGS,
  Strings,
  ZONOAPPROUTES,
  colors,
  emailValidate,
  globalStyles,
  mobileNumberValidate,
  valueRequired,
} from '@zonofi/zono-app';
import React from 'react';
import _ from 'lodash';
import { useSendOTPMutation } from '@zonofi/seller-rtk-store';
import LinearGradient from 'react-native-linear-gradient';
import { ActivityIndicator } from 'react-native-paper';
import { NetInfoState, useNetInfo } from '@react-native-community/netinfo';
import CountDown from 'react-native-countdown-component';
import { err } from 'react-native-svg/lib/typescript/xml';

export const LoginScreen: React.FC<AuthStackNavProps<'LoginScreen'>> = ({
  navigation,
}) => {
  const [inputIsMobileNumber, setInputIsMobileNumber] = React.useState(false);
  const [error, setError] = React.useState({
    errorString: '',
    disabled: false,
  });
  const [isValid, setIsValid] = React.useState(false);
  const [post, response] = useSendOTPMutation();

  const inputRef = React.useRef<AnimatedTextInputRef>();

  const internetState: NetInfoState = useNetInfo();

  React.useEffect(() => {
    if (response.isSuccess && response.data) {
      if (response.data.sendOtp) {
        navigation.navigate(ZONOAPPROUTES.OTP_SCREEN, {
          inputValue: inputRef.current.getTextValue(),
          isMobile: inputIsMobileNumber,
        });
      } else if (response.data?.message) {
        setError({
          ...{
            errorString: response.data?.message,
            disabled: true,
          },
        });
      }
    } else if (response.isError && response.error) {
      setError({
        ...{
          //@ts-ignore
          errorString: response.error?.data?.message,
          disabled: true,
        },
      });
    }
  }, [response]);

  React.useEffect(() => {
    if (_.isNil(internetState.isConnected)) {
      setError({
        errorString: Strings.CONNECTION_ERROR_OTP_FAILED,
        disabled: false,
      });
    } else {
      console.log('3e3');
      setError({
        errorString: '',
        disabled: false,
      });
    }
  }, [internetState]);

  const onSubmit = () => {
    console.log(inputRef.current.getTextValue(), 'POP');
    if (inputRef.current.getTextValue()) {
      inputIsMobileNumber
        ? post({
            authChannel: 'mobile',
            mobile: `091${inputRef.current.getTextValue().toString()}`,
          })
        : post({
            authChannel: 'email',
            email: inputRef.current.getTextValue(),
          });
    }
  };

  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.flexColAlCenterJcSpaceArnd,
        globalStyles.pH16,
        { backgroundColor: 'white' },
      ]}
    >
      <View style={[globalStyles.flexColAlCenterJcCenter]}>
        <SVGS.PharmarackVertical />
        <Text
          style={[
            globalStyles.poppinRegular12,
            { color: colors['lightTheme'].textPrimary },
          ]}
        >
          {Strings.REAL_TIME_INFO}
        </Text>
      </View>

      <View style={[globalStyles.flexColAlCenterJcCenter]}>
        <Text
          style={[
            globalStyles.poppinBold20,
            { color: colors['lightTheme'].textPrimary },
          ]}
        >
          {'Log In'}
        </Text>
        <Text
          style={[
            globalStyles.poppinMedium12,
            globalStyles.mT4,
            globalStyles.mB24,
            { color: colors['lightTheme'].grey },
          ]}
        >
          {'To access your PharmaConnect 2.0 account'}
        </Text>
        <AnimatedTextInput
          ref={inputRef}
          label="Mobile Number / Email Id"
          onChangeText={(text) => {
            console.log(
              _.isFinite(Number(text[0])),
              inputIsMobileNumber,
              'TESR'
            );
            if (inputIsMobileNumber !== _.isFinite(Number(text[0]))) {
              setInputIsMobileNumber(_.isFinite(Number(text[0])));
            }
          }}
          onValidate={(valid) => {
            if (isValid !== valid) {
              setIsValid(valid);
            }
          }}
          validationRules={[
            valueRequired,
            inputIsMobileNumber ? mobileNumberValidate : emailValidate,
          ]}
          mask={{
            mask: '9999999999',
          }}
          maxLength={10}
          prefix={inputIsMobileNumber ? '+91' : ''}
          containerStyle={[globalStyles.width100]}
          keyboardType={
            inputIsMobileNumber
              ? InputKeyboardType.PHONE
              : InputKeyboardType.EMAIL
          }
        />
        <Text
          style={[
            globalStyles.poppinMedium12,
            globalStyles.pT10,
            { color: colors['lightTheme'].grey },
          ]}
        >
          {'A 4 digit code will be sent'}
        </Text>
      </View>

      <TouchableOpacity
        onPress={onSubmit}
        disabled={!isValid && error.disabled}
        style={[globalStyles.alignSelfStretch, { opacity: isValid ? 1 : 0.6 }]}
      >
        <LinearGradient
          colors={['#4481B4', '#22415A']}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 1 }}
          style={[
            globalStyles.alignItemsCenter,
            globalStyles.borderRd8,
            globalStyles.pV16,
          ]}
        >
          {response.isLoading ? (
            <ActivityIndicator
              size={'small'}
              color={colors['lightTheme'].white}
            />
          ) : (
            <Text
              style={[
                globalStyles.poppinBold16,
                { color: colors['lightTheme'].textTertiary },
              ]}
            >
              {'Generate OTP'}
            </Text>
          )}
        </LinearGradient>
      </TouchableOpacity>

      <View>
        {error.errorString && error.disabled ? (
          <OtpLockMessage
            timeLeft={response.data?.timeLeft}
            uom={response.data?.uom}
            error={error.errorString}
            onFinish={() => {
              setError({
                errorString: '',
                disabled: false,
              });
            }}
          />
        ) : (
          <Text>{error.errorString}</Text>
        )}
      </View>
    </View>
  );
};

/* eslint-disable-next-line */
export interface OtpLockMessageProps {
  error: string;
  onFinish: () => void;
  timeLeft?: number;
  uom?: string;
}

export const OtpLockMessage: React.FC<OtpLockMessageProps> = ({
  error,
  onFinish,
  timeLeft = 0,
  uom = 'minutes',
}) => {
  const index = error.indexOf(timeLeft.toString());
  const reqTime = uom === 'minutes' ? timeLeft * 60 : timeLeft;
  return (
    <View style={{ flexDirection: 'row' }}>
      <Text>
        {error.slice(0, index)}
        <CountDown
          until={reqTime}
          digitStyle={{
            backgroundColor: 'transparent',
            width: 'auto',
            height: 16,
          }}
          // digitTxtStyle={styles.error}
          onFinish={onFinish}
          // separatorStyle={styles.error}
          timeToShow={['M', 'S']}
          showSeparator
          timeLabels={{ m: '', s: '' }}
        />
        {` minutes.`}
      </Text>
    </View>
  );
};
