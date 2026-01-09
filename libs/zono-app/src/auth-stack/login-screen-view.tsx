import React, { SetStateAction, useEffect, useState } from 'react';
import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { AnimatedTextInput, Text } from '../common';
import { Strings } from '../locales';
import { ACTUAL_WIDTH } from '../constants';
import { AnimatedTextInputRef, InputKeyboardType } from '../types';
import {
  emailValidate,
  ERROR_MESSAGES,
  mobileWithCodeValidate,
  onlyDigits,
  ValidationRule,
  valueRequired,
} from '@zonofi/common';
import Icon from 'react-native-easy-icon';
import { CountryObject } from '@zonofi/i18n';

interface LoginScreenViewProps {
  errorMessage: string;
  loginVal: string;
  setLoginVal: React.Dispatch<SetStateAction<string>>;
  onChangeText: (text: string) => void;
  isEmail: boolean;
  isLoginDisable: boolean;
  selectedCountry: CountryObject;
  setSelectedCountry: React.Dispatch<SetStateAction<CountryObject>>;
}

export const LoginScreenView: React.FC<LoginScreenViewProps> = ({
  errorMessage,
  onChangeText,
  loginVal,
  setLoginVal,
  isEmail,
  isLoginDisable,
  selectedCountry,
  setSelectedCountry,
}) => {
  const [isValid, setIsValid] = useState(false);
  const inputRef = React.useRef<AnimatedTextInputRef>(null);

  useEffect(() => {
    inputRef?.current?.onFocus();
  }, []);

  const emailOrMobileValueRequired: ValidationRule = (value: string) =>
    valueRequired(value, ERROR_MESSAGES.EMAIL_OR_MOBILE);

  return (
    <View
      style={[
        globalStyles.alignSelfFlexStart,
        errorMessage ? globalStyles.mB20 : globalStyles.mB80,
      ]}
    >
      <Text
        style={[
          globalStyles.ttHovesBold24,
          globalStyles.mT50,
          { color: colors['lightTheme'].black },
        ]}
      >
        {Strings.LETS_GET_STARTED}
      </Text>
      <Text
        style={[
          globalStyles.ttHovesMedium14,
          globalStyles.pT10,
          globalStyles.pB40,
          {
            color: colors['lightTheme'].textSecondary,
            width: ACTUAL_WIDTH * 0.71,
          },
        ]}
      >
        {Strings.ENTER_MOBILE_FOR_CODE}
      </Text>
      <AnimatedTextInput
        ref={inputRef}
        label={Strings.MOBILE_NUM_EMAILID}
        value={loginVal}
        onChangeText={onChangeText}
        onValidate={(valid) => {
          if (isValid !== valid) {
            setIsValid(valid);
          }
        }}
        validationRules={[
          emailOrMobileValueRequired,
          isEmail ? emailValidate : mobileWithCodeValidate,
        ]}
        needCountryCode={!isEmail}
        containerStyle={[globalStyles.width100, globalStyles.height50]}
        setInputText={setLoginVal}
        keyboardType={InputKeyboardType.EMAIL}
        disabled={isLoginDisable}
        errorTextStyle={[
          globalStyles.alignSelfFlexStart,
          globalStyles.ttHovesMedium13,
          globalStyles.textAlignLeft,
          { color: colors['lightTheme'].danger },
        ]}
        validateInput={!isEmail ? onlyDigits : undefined}
        needErrorIcon
        bordercolor={
          errorMessage
            ? colors['lightTheme'].danger
            : colors['lightTheme'].black
        }
        labeltextColor={
          errorMessage
            ? colors['lightTheme'].danger
            : colors['lightTheme'].textPrimary
        }
        setSelectedCountry={setSelectedCountry}
        selectedCountry={selectedCountry}
      />

      {errorMessage && (
        <View
          style={[
            globalStyles.flexRowAlCenter,
            globalStyles.mT5,
            { marginBottom: 60 },
          ]}
        >
          <Icon
            type={'antdesign'}
            name={'exclamationcircleo'}
            style={[{ color: colors['lightTheme'].red }, globalStyles.mR4]}
          />
          <Text
            style={[
              globalStyles.alignSelfFlexStart,
              globalStyles.ttHovesMedium13,
              globalStyles.textAlignLeft,
              { color: colors['lightTheme'].danger },
            ]}
          >
            {errorMessage}
          </Text>
        </View>
      )}
    </View>
  );
};
