import { View } from 'react-native';
import { AuthStackNavProps } from '@zonofi/zono-app';
import {
  AnimatedTextInput,
  AnimatedTextInputRef,
  GradientButton,
  InputKeyboardType,
  SVGS,
  Strings,
  Text,
  ZONOAPPROUTES,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import React from 'react';
import {
  getUser,
  useAppSelector,
  useSendOTPMutation,
} from '@zonofi/seller-rtk-store';
import { mobileNumberValidate, valueRequired } from '@zonofi/common';

const MASK_NUM = '9999999999';
const MAX_LEN = 10;
export const CustomerMobileOnboardingScreen: React.FC<
  AuthStackNavProps<'CustomerMobileOnboardingScreen'>
> = ({ navigation, route }) => {
  const [error, setError] = React.useState({
    errorString: '',
    disabled: false,
  });
  const [isValid, setIsValid] = React.useState(false);
  const userId = useAppSelector(getUser)?.id;
  const [post, response] = useSendOTPMutation();

  const inputRef = React.useRef<AnimatedTextInputRef>();

  const onSubmit = () => {
    const mobileNumber = inputRef.current?.getTextValue();
    post({
      authChannel: 'mobile',
      mobile: `091${mobileNumber}`,
      inviteId: userId,
    });
  };

  React.useEffect(() => {
    if (response.isSuccess && response.data) {
      if (response.data.sendOtp) {
        setError({
          disabled: false,
          errorString: '',
        });
        const mobileNumber = inputRef.current?.getTextValue();
        navigation.navigate(ZONOAPPROUTES.OTP_SCREEN, {
          inputValue: String(mobileNumber),
          isMobile: true,
          mfaStatus: false,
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
        globalStyles.pH12,
        { backgroundColor: colors['lightTheme'].secondary },
      ]}
    >
      <View style={[globalStyles.flexColAlCenterJcCenter]}>
        <SVGS.PharmarackVertical />
        <Text
          style={[
            globalStyles.ttHovesRegular10,
            { color: colors['lightTheme'].textPrimary },
          ]}
        >
          {Strings.REAL_TIME_INFO}
        </Text>
      </View>

      <Text
        style={[
          globalStyles.ttHovesDemiBold14,
          { color: colors['lightTheme'].textPrimary },
        ]}
      >
        {Strings.VERIFY_MOBILE_SEAMLESS_LOGIN}
      </Text>

      <View style={[globalStyles.flexColAlCenterJcCenter]}>
        <View style={[globalStyles.flexRowAlCenter]}>
          <Text
            style={[
              globalStyles.ttHovesRegular10,
              { color: colors['lightTheme'].textPrimary },
            ]}
          >
            {Strings.EMAIL}
          </Text>
          <Text
            style={[
              globalStyles.ttHovesRegular10,
              { color: colors['lightTheme'].textPrimary },
            ]}
          >
            {route.params?.email}
          </Text>
          <SVGS.Verified />
        </View>
        <Text
          style={[
            globalStyles.ttHovesBold20,
            { color: colors['lightTheme'].textPrimary },
          ]}
        >
          {Strings.ENTER_YOUR_MOBILE_NUM}
        </Text>
        <AnimatedTextInput
          ref={inputRef}
          label={Strings.MOBILE_NUM}
          onValidate={(valid) => {
            if (isValid !== valid) {
              setIsValid(valid);
            }
          }}
          validationRules={[valueRequired, mobileNumberValidate]}
          mask={{
            mask: MASK_NUM,
          }}
          maxLength={MAX_LEN}
          prefix={Strings.MOBILE_NUM_PREFIX}
          containerStyle={[globalStyles.width100]}
          keyboardType={InputKeyboardType.PHONE}
        />
        <Text
          style={[
            globalStyles.ttHovesMedium12,
            globalStyles.pT10,
            { color: colors['lightTheme'].grey },
          ]}
        >
          {Strings.FOUR_DIGIT_CODE}
        </Text>
      </View>
      <GradientButton
        onPress={onSubmit}
        text={Strings.GEN_OTP}
        disabled={!isValid && error.disabled}
        isLoading={response.isLoading}
      />
    </View>
  );
};
