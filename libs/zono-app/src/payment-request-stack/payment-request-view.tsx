import React from 'react';
import { ScrollView, View, Text } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
import { AnimatedTextInput } from '../common';
import { AnimatedTextInputRef, InputKeyboardType } from '../types';

const commonTextInputProps = {
  keyboardType: InputKeyboardType.EMAIL,
  labelText: globalStyles.ttHovesMedium14.fontFamily,
  bordercolor: colors['lightTheme'].textSecondary,
  labeltextColor: colors['lightTheme'].textSecondary,
};

const PaymentDetailSection = ({ title, subtitle }) => (
  <View>
    <Text
      style={[
        globalStyles.ttHovesDemiBold10,
        globalStyles.letterSpaceOneAndtwoTenth,
        {
          color: colors['lightTheme'].secondaryBlack,
        },
      ]}
    >
      {title}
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
      {subtitle}
    </Text>
  </View>
);

export const PaymentRequestView: React.FC = () => {
  const invoiceAmountRef = React.useRef<AnimatedTextInputRef>(null);
  const noteRef = React.useRef<AnimatedTextInputRef>(null);

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={[globalStyles.p16]}
      keyboardShouldPersistTaps="handled"
    >
      {/* Payment Details Section */}
      <PaymentDetailSection
        title={Strings.PAYMENT_DETAILS}
        subtitle={Strings.PAYMENT_DETAILS_SUB_TEXT}
      />

      <View
        style={[
          globalStyles.p16,
          globalStyles.borderRd12,
          globalStyles.mB28,
          {
            backgroundColor: colors['lightTheme'].white,
          },
        ]}
      >
        <AnimatedTextInput
          ref={invoiceAmountRef}
          value={''}
          label={` ${Strings.INVOICE_PAYMENT_AMOUNT} `}
          onChangeText={(text) => {}}
          onValidate={(valid) => {}}
          maxLength={16}
          containerStyle={[
            globalStyles.width100,
            globalStyles.mB30,
            globalStyles.alignSelfCenter,
            globalStyles.height50,
          ]}
          textInputheight={50}
          {...commonTextInputProps}
        />

        <AnimatedTextInput
          ref={noteRef}
          value={''}
          label={` ${Strings.NOTE} `}
          onChangeText={(text) => {}}
          onValidate={(valid) => {}}
          containerStyle={[
            globalStyles.width100,
            globalStyles.mB4,
            globalStyles.alignSelfCenter,
            globalStyles.height140,
          ]}
          textInputheight={140}
          multiline={true}
          {...commonTextInputProps}
        />
      </View>

      {/* Payment Request On Section */}
      <PaymentDetailSection
        title={Strings.PAYMENT_REQUEST_ON}
        subtitle={Strings.PAYMENT_REQUEST_ON_SUB_TEXT}
      />
    </ScrollView>
  );
};
