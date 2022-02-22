import React, { useState } from 'react';
import {
  colors,
  fontConfig,
  GradientText,
  LabelInputVariants,
  OptionsButton,
  ZlabelInput,
} from '@zonofi/design-system';
import { InputKeyboardType, Strings, isWeb } from '@zonofi/helpers';
import { View, StyleSheet, Text } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface PaymentFormProps {
  distributorName: string;
  data: {
    headerText?: string;
    dataValue: string | number;
  }[];
}

// eslint-disable-next-line no-empty-pattern
export const PaymentForm: React.FC<PaymentFormProps> = ({
  distributorName,
  data,
}) => {
  const [userOption, setUserOption] = useState(data[0].dataValue.toString());

  return (
    <View style={{ justifyContent: 'center', flexDirection: 'column' }}>
      <GradientText
        colors={[
          colors.textLinearGradientColor.firstColor,
          colors.textLinearGradientColor.secondColor,
          colors.textLinearGradientColor.thirdColor,
        ]}
        size={18}
      >
        {distributorName}
      </GradientText>
      <View style={styles.viewStyle}>
        <Text style={styles.textStyle}>{Strings.SELECT_PAYMENT}</Text>
        <View style={styles.subViewStyle}>
          <OptionsButton
            data={data}
            prefix={Strings.RUPEE_SIGN}
            optionWidth={wp('45%')}
            value={userOption}
            setValue={setUserOption}
            style={styles.optionButtonStyle}
            optionStyle={styles.oStyle}
            optionHeight={hp('8%')}
          />
        </View>
        <ZlabelInput
          variant={LabelInputVariants.label_inside}
          actionText={''}
          labelText={'Enter Payable Amount'}
          initialValue={userOption}
          validationRules={[]}
          prefixText={Strings.RUPEE_SIGN}
          labelTextStyle={styles.labelStyle}
          inputStyle={{
            fontSize: 16,
            lineHeight: 16,
            color: colors.zonoWhite.color,
          }}
          prefixTextStyle={{
            fontSize: 16,
            lineHeight: 16,
            color: colors.zonoWhite.color,
            margin: 0,
          }}
          keyboardType={InputKeyboardType.PHONE}
          onChangeText={(event) => {
            setUserOption(event.toString());
          }}
          style={{
            borderColor: colors.containerColor.color,
            alignSelf: 'center',
            width: wp('90%'),
          }}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  textStyle: {
    fontSize: 13,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    textTransform: 'uppercase',
    color: colors.labelColor.grey,
    paddingVertical: hp('1%'),
    paddingLeft: wp('5%'),
    letterSpacing: 2,
  },

  labelStyle: {
    fontSize: 12,
    color: colors.labelColor.grey,
  },

  viewStyle: {
    flexDirection: 'column',
    alignSelf: 'center',
  },

  subViewStyle: {
    flexDirection: 'row',
    alignSelf: 'center',
  },

  optionButtonStyle: {
    paddingVertical: hp('1%'),
    justifyContent: 'center',
    alignContent: 'flex-start',
    alignItems: 'center',
  },
  oStyle:{
    borderColor: colors.containerColor.color,
    borderRadius: 10,
    alignSelf: 'center',
  },
  

});

export default PaymentForm;
