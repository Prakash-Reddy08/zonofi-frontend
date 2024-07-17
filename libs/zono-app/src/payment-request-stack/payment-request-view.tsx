import React from 'react';
import { ScrollView, View, Text } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
import { AnimatedTextInput } from '../common';
import { AnimatedTextInputRef, InputKeyboardType } from '../types';

export const PaymentRequestView: React.FC = () => {
  const inputRef = React.useRef<AnimatedTextInputRef>();

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={[globalStyles.p16]}
    >
      <Text
        style={[
          globalStyles.ttHovesDemiBold10,
          globalStyles.letterSpaceOneAndtwoTenth,
          {
            color: colors['lightTheme'].secondaryBlack,
          },
        ]}
      >
        {Strings.PAYMENT_DETAILS}
      </Text>
      <Text
        style={[
          globalStyles.ttHovesRegular12,
          globalStyles.pV12,
          {
            color: colors['lightTheme'].darkGrey,
          },
        ]}
      >
        {Strings.PAYMENT_DETAILS_SUB_TEXT}
      </Text>

      <View
        style={[
          globalStyles.p16,
          globalStyles.borderRd12,
          {
            backgroundColor: colors['lightTheme'].white,
          },
        ]}
      >
        <AnimatedTextInput
          ref={inputRef}
          value={''}
          label={` ${'Invoice Amount*'} `}
          onChangeText={(text) => {}}
          onValidate={(valid) => {}}
          maxLength={16}
          containerStyle={[
            globalStyles.width100,
            globalStyles.mB8,
            globalStyles.alignSelfCenter,
          ]}
          keyboardType={InputKeyboardType.EMAIL}
        />

        {/* <AnimatedTextInput
          ref={inputRef}
          value={''}
          label={` ${'Note (If any)'} `}
          onChangeText={(text) => {}}
          onValidate={(valid) => {}}
          maxLength={16}
          containerStyle={[
            globalStyles.width100,
            globalStyles.mB8,
            globalStyles.alignSelfCenter,
            // {
            //   height: 140,
            // },
          ]}
          keyboardType={InputKeyboardType.EMAIL}
        /> */}
      </View>
    </ScrollView>
  );
};
