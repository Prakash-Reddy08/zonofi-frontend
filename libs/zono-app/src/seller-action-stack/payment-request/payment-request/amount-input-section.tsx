import React from 'react';
import { View } from 'react-native';
import { colors, globalStyles } from '../../../styles';
import { AnimatedTextInput } from '../../../common';
import { Strings } from '../../../locales';
import { AnimatedTextInputRef, InputKeyboardType } from '../../../types';
import { amountValidate, isIos, valueRequired } from '@zonofi/common';
import ShimmerPlaceholder from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import { i18nService } from '@zonofi/i18n';

interface AmountInputSectionProps {
  onChangeText: (key: 'amount' | 'notes', value: string) => void;
  state: {
    amount: string;
    notes: string;
  };
  isLoading?: boolean;
}

export const AmountInputSection: React.FC<AmountInputSectionProps> = (
  props
) => {
  const { onChangeText, state, isLoading = false } = props;
  const amountRef = React.useRef<AnimatedTextInputRef>(null);
  const noteRef = React.useRef<AnimatedTextInputRef>(null);

  const inputFields = [
    {
      key: 'amount',
      ref: amountRef,
      value: state.amount,
      label: ` ${Strings.AMOUNT} `,
      prefix: `${i18nService.getCurrencySymbol()} `,
      maxLength: 16,
      placeholder: Strings.ENTER_AMOUNT,
      onChangeText: (text: string) => onChangeText('amount', text),
      textInputheight: isIos() ? 25 : 50,
      keyboardType: InputKeyboardType.NUMBER,
      validationRules: [valueRequired],
      prefixTextStyle: [
        globalStyles.ttHovesMedium16,
        { color: colors['lightTheme'].textPrimary },
      ],
      checkFocus: false,
      displayError: true,
      displayErrorTop: globalStyles.mT2,
      errorTextStyle: [
        globalStyles.ttHovesMedium14,
        globalStyles.textAlignLeft,
        { color: colors['lightTheme'].danger },
      ],
      containerStyleAdditions: [globalStyles.mB30, globalStyles.height50],
      validateInput: amountValidate,
    },
    {
      key: 'notes',
      ref: noteRef,
      value: state.notes,
      label: ` ${Strings.NOTE} `,
      placeholder: Strings.ENTER_MESSAGE,
      onChangeText: (text: string) => onChangeText('notes', text),
      textInputheight: isIos() ? 45 : 70,
      keyboardType: InputKeyboardType.EMAIL,
      multiline: true,
      containerStyleAdditions: [globalStyles.mB4, globalStyles.height72],
    },
  ];

  return (
    <View
      style={[
        globalStyles.p16,
        globalStyles.borderRd12,
        globalStyles.mV12,
        { backgroundColor: colors['lightTheme'].white },
      ]}
    >
      {inputFields.map((field) => (
        <React.Fragment key={field.key}>
          {isLoading && field.key === 'amount' ? (
            <ShimmerPlaceholder
              style={[
                globalStyles.width100,
                globalStyles.height55,
                globalStyles.mB30,
                globalStyles.borderRd8,
                { backgroundColor: colors['lightTheme'].lightGray },
              ]}
              shimmerColors={[
                colors['lightTheme'].lightGray,
                colors['lightTheme'].white,
                colors['lightTheme'].lightGray,
              ]}
              LinearGradient={LinearGradient}
            />
          ) : (
            <AnimatedTextInput
              ref={field.ref}
              value={field.value}
              label={field.label}
              onChangeText={field.onChangeText}
              prefix={field.prefix}
              maxLength={field.maxLength}
              containerStyle={[
                globalStyles.width100,
                globalStyles.alignSelfCenter,
                ...(field.containerStyleAdditions || []),
              ]}
              validationRules={field.validationRules}
              placeholder={field.placeholder}
              placeholderTextColor={colors['lightTheme'].mistGray}
              textInputheight={field.textInputheight}
              prefixTextStyle={field.prefixTextStyle}
              labelText={globalStyles.ttHovesMedium14.fontFamily}
              bordercolor={colors['lightTheme'].dimGray}
              labeltextColor={colors['lightTheme'].dimGray}
              textFontStyle={globalStyles.ttHovesMedium16}
              checkFocus={field.checkFocus}
              keyboardType={field.keyboardType}
              displayError={field.displayError}
              displayErrorTop={field.displayErrorTop}
              errorTextStyle={field.errorTextStyle}
              multiline={field.multiline}
              validateInput={
                field.key === 'amount' ? field.validateInput : undefined
              }
            />
          )}
        </React.Fragment>
      ))}
    </View>
  );
};
