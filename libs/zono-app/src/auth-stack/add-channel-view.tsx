import React, { useEffect } from 'react';
import { View } from 'react-native';
import { globalStyles, colors } from '../styles';
import { Strings } from '../constants';
import { AnimatedTextInput, GradientButton, Text } from '../common';
import { AnimatedTextInputRef, AuthState, InputKeyboardType } from '../types';
import { useUserSendOtpMutation } from '@zonofi/seller-rtk-store';
import {
  mobileNumberValidate,
  valueRequired,
  emailValidate,
} from '@zonofi/common';

const MASK_NUM = '9999999999';
const MAX_LEN = 10;

interface AddChannelViewProps {
  channel: 'mobile' | 'email';
  setOtpSent: (val: boolean) => void;
  authState: AuthState;
  setAuthState: (val: AuthState) => void;
  existingContact: string;
}

export const AddChannelView: React.FC<AddChannelViewProps> = ({
  channel,
  setOtpSent,
  authState,
  setAuthState,
  existingContact,
}) => {
  const inputIsMobileNumber = channel === 'mobile';
  const inputRef = React.useRef<AnimatedTextInputRef>();
  const [isValid, setIsValid] = React.useState(false);

  const [addChannel, response] = useUserSendOtpMutation();

  const onSubmit = () => {
    if (channel === 'email') {
      addChannel({ mobile: existingContact, email: authState.inputValue });
    } else {
      addChannel({
        email: existingContact,
        mobile: `091${authState.inputValue}`,
      });
    }
  };

  useEffect(() => {
    if (response?.isSuccess && response?.data) {
      setOtpSent(true);
      setAuthState({ ...authState, channelNotAvailable: 'none' });
    }
  }, [response]);

  return (
    <React.Fragment>
      <View style={[globalStyles.mV30]}>
        <AnimatedTextInput
          ref={inputRef}
          label={inputIsMobileNumber ? Strings.MOBILE_NUM : Strings.EMAIL}
          onValidate={(valid) => {
            if (isValid !== valid) {
              setIsValid(valid);
            }
          }}
          validationRules={[
            valueRequired,
            inputIsMobileNumber ? mobileNumberValidate : emailValidate,
          ]}
          mask={inputIsMobileNumber ? { mask: MASK_NUM } : undefined}
          maxLength={inputIsMobileNumber ? MAX_LEN : undefined}
          prefix={inputIsMobileNumber ? Strings.MOBILE_NUM_PREFIX : ''}
          containerStyle={[globalStyles.width100]}
          keyboardType={
            inputIsMobileNumber
              ? InputKeyboardType.NUMBER
              : InputKeyboardType.EMAIL
          }
          onChangeText={(text) =>
            setAuthState({ ...authState, inputValue: text })
          }
        />
        <Text
          style={[
            globalStyles.ttHovesMedium12,
            globalStyles.pT10,
            { color: colors['lightTheme'].grey },
            globalStyles.textAlignCenter,
          ]}
        >
          {Strings.FOUR_DIGIT_CODE}
        </Text>
      </View>
      <GradientButton
        onPress={onSubmit}
        text={Strings.CONTINUE}
        disabled={!isValid}
        isLoading={response?.isLoading}
      />
    </React.Fragment>
  );
};
