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
import {
  getUser,
  useAppSelector,
  useSendOTPMutation,
  useUserSendOtpMutation,
} from '@zonofi/seller-rtk-store';
import LinearGradient from 'react-native-linear-gradient';
import { ActivityIndicator } from 'react-native-paper';
import { NetInfoState, useNetInfo } from '@react-native-community/netinfo';
import CountDown from 'react-native-countdown-component';
import { err } from 'react-native-svg/lib/typescript/xml';

export const CustomerMobileOnboardingScreen: React.FC<
  AuthStackNavProps<'CustomerMobileOnboardingScreen'>
> = ({ navigation, route }) => {
  const [error, setError] = React.useState({
    errorString: '',
    disabled: false,
  });
  const [isValid, setIsValid] = React.useState(false);
  const userId = useAppSelector(getUser).id;
  const [post, response] = useUserSendOtpMutation();

  const inputRef = React.useRef<AnimatedTextInputRef>();

  const onSubmit = () => {
    const mobileNumber = inputRef.current.getTextValue();
    post({
      authChannel: 'mobile',
      mobile: `091${mobileNumber}`,
      userId: userId,
    });
  };

  React.useEffect(() => {
    if (response.isSuccess && response.data) {
      if (response.data.sendOtp) {
        setError({
          disabled: false,
          errorString: '',
        });
        const mobileNumber = inputRef.current.getTextValue();
        navigation.navigate(ZONOAPPROUTES.OTP_SCREEN, {
          inputValue: mobileNumber,
          isMobile: true,
        });
      } else if (response.data?.message) {
        setError({
          disabled: false,
          errorString: response.data.message,
        });
      }
    }
  }, [response]);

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

      <Text
        style={[
          globalStyles.poppinSemiBold14,
          { color: colors['lightTheme'].textPrimary },
        ]}
      >
        {Strings.VERIFY_MOBILE_SEAMLESS_LOGIN}
      </Text>

      <View style={[globalStyles.flexColAlCenterJcCenter]}>
        <View style={[globalStyles.flexRowAlCenter]}>
          <Text
            style={[
              globalStyles.poppinRegular12,
              { color: colors['lightTheme'].textPrimary },
            ]}
          >
            {Strings.EMAIL}
          </Text>
          <Text
            style={[
              globalStyles.poppinRegular12,
              { color: colors['lightTheme'].textPrimary },
            ]}
          >
            {route.params?.email}
          </Text>
          <SVGS.Verified />
        </View>
        <Text
          style={[
            globalStyles.poppinBold20,
            { color: colors['lightTheme'].textPrimary },
          ]}
        >
          {'Enter your mobile number'}
        </Text>
        <AnimatedTextInput
          ref={inputRef}
          label="Mobile Number"
          onValidate={(valid) => {
            if (isValid !== valid) {
              setIsValid(valid);
            }
          }}
          validationRules={[valueRequired, mobileNumberValidate]}
          mask={{
            mask: '9999999999',
          }}
          maxLength={10}
          prefix={'+91'}
          containerStyle={[globalStyles.width100]}
          keyboardType={InputKeyboardType.PHONE}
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
    </View>
  );
};
