import React from 'react';
import { View } from 'react-native';
import { colors, globalStyles } from '../../styles';
import { AnimatedTextInput, Text } from '../../common';
import { Strings } from '../../constants';
import { AnimatedTextInputRef, InputKeyboardType } from '../../types';
import { valueRequired } from '@zonofi/common';

interface PaymentRequestViewProps {}

export const PaymentRequestView: React.FC<PaymentRequestViewProps> = () => {
  // Refs
  const invoiceAmountRef = React.useRef<AnimatedTextInputRef>(null);
  const noteRef = React.useRef<AnimatedTextInputRef>(null);

  return (
    <View style={[globalStyles.flex1, globalStyles.pV12, globalStyles.pH16]}>
      <Text
        style={[
          globalStyles.ttHovesDemiBold10,
          globalStyles.letterSpaceOneAndtwoTenth,
          { color: colors['lightTheme'].secondaryBlack },
        ]}
      >
        {'AMOUNT TO BE RECEIVED'}
      </Text>

      <Text
        style={[
          globalStyles.ttHovesRegular12,
          globalStyles.mT6,
          { color: colors['lightTheme'].darkGrey },
        ]}
      >
        {'Enter amount to be received by the payee'}
      </Text>

      <View
        style={[
          globalStyles.p16,
          globalStyles.borderRd12,
          globalStyles.mV12,
          { backgroundColor: colors['lightTheme'].white },
        ]}
      >
        <AnimatedTextInput
          ref={invoiceAmountRef}
          value={''}
          label={` ${Strings.AMOUNT} `}
          onChangeText={() => {}}
          prefix={Strings.RUPEE_SIGN}
          maxLength={16}
          containerStyle={[
            globalStyles.width100,
            globalStyles.mB30,
            globalStyles.alignSelfCenter,
            globalStyles.height50,
          ]}
          validationRules={[valueRequired]}
          placeholder={'Enter Amount'}
          placeholderTextColor={colors['lightTheme'].mistGray}
          textInputheight={50}
          prefixTextStyle={[
            globalStyles.ttHovesMedium16,
            { color: colors['lightTheme'].textPrimary },
          ]}
          labelText={globalStyles.ttHovesMedium14.fontFamily}
          bordercolor={colors['lightTheme'].dimGray}
          labeltextColor={colors['lightTheme'].dimGray}
          textFontStyle={globalStyles.ttHovesMedium16}
          checkFocus={false}
          keyboardType={InputKeyboardType.NUMBER}
          displayError={true}
          displayErrorTop={globalStyles.mT2}
          errorTextStyle={[
            globalStyles.ttHovesMedium14,
            globalStyles.textAlignLeft,
            { color: colors['lightTheme'].danger },
          ]}
        />

        <AnimatedTextInput
          ref={noteRef}
          value={''}
          label={` ${Strings.NOTE} `}
          onChangeText={(text) => {}}
          containerStyle={[
            globalStyles.width100,
            globalStyles.mB4,
            globalStyles.alignSelfCenter,
            globalStyles.height72,
          ]}
          placeholder={'Enter Message...'}
          placeholderTextColor={colors['lightTheme'].mistGray}
          textInputheight={70}
          multiline={true}
          labelText={globalStyles.ttHovesMedium14.fontFamily}
          bordercolor={colors['lightTheme'].dimGray}
          labeltextColor={colors['lightTheme'].dimGray}
          textFontStyle={globalStyles.ttHovesMedium16}
        />
      </View>
    </View>
  );
};
