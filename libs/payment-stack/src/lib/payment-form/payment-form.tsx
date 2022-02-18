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
    <View style={{ justifyContent: 'center' }}>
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
      <View style={{ flexDirection: 'column' }}>
        {isWeb() ? (
          <Text style={styles.webTextStyle}>{Strings.SELECT_PAYMENT}</Text>
        ) : (
          <Text style={styles.textStyle}>{Strings.SELECT_PAYMENT}</Text>
        )}

        <View style={{ flexDirection: 'row' }}>
          {isWeb() ? (
            <OptionsButton
              data={data}
              prefix={Strings.RUPEE_SIGN}
              optionWidth={wp('48%')}
              // optionWidth={'48%'}
              value={userOption}
              setValue={setUserOption}
              style={{
                paddingVertical: hp('1%'),
                justifyContent: 'center',
                // alignContent:'flex-start'
                // marginHorizontal: hp('3%')
              }}
              optionStyle={{
                borderColor: colors.containerColor.color,
                borderRadius: 10,
                // paddingLeft:'39%'
              }}
              optionHeight={hp('8%')}
            />
          ) : (
            <OptionsButton
              data={data}
              prefix={Strings.RUPEE_SIGN}
              optionWidth={wp('45%')}
              // optionWidth={'48%'}
              value={userOption}
              setValue={setUserOption}
              style={{
                paddingVertical: hp('1%'),
                // alignSelf:'center',

                // alignContent:'flex-start',
                // marginRight:hp('2%')
                marginHorizontal: wp('0%'),
                alignItems: 'center',
              }}
              optionStyle={{
                borderColor: colors.containerColor.color,
                borderRadius: 10,
                alignSelf: 'center',
                // paddingLeft:'39%'
              }}
              optionHeight={hp('8%')}
            />
          )}
        </View>
        {isWeb() ? (
          <ZlabelInput
            variant={LabelInputVariants.label_inside}
            actionText={''}
            labelText={'Enter Payable Amount'}
            initialValue={userOption}
            validationRules={[]}
            prefixText={Strings.RUPEE_SIGN}
            labelTextStyle={{ fontSize: 12, color: colors.labelColor.grey }}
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
              // console.log(userOption);
            }}
            // style={{ borderColor: colors.containerColor.color, marginHorizontal:hp('4%'),width:'96%' }}
            style={{
              borderColor: colors.containerColor.color,
              alignSelf: 'center',
              width: wp('96%'),
            }}
          />
        ) : (
          <ZlabelInput
            variant={LabelInputVariants.label_inside}
            actionText={''}
            labelText={'Enter Payable Amount'}
            initialValue={userOption}
            validationRules={[]}
            prefixText={Strings.RUPEE_SIGN}
            labelTextStyle={{ fontSize: 12, color: colors.labelColor.grey }}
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
              // console.log(userOption);
            }}
            // style={{ borderColor: colors.containerColor.color, marginHorizontal:hp('4%'),width:'96%' }}
            style={{ borderColor: colors.containerColor.color }}
          />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  webTextStyle: {
    fontSize: 13,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    textTransform: 'uppercase',
    color: colors.labelColor.grey,
    paddingVertical: hp('1%'),
    paddingLeft: wp('2%'),
    letterSpacing: 2,
  },
  textStyle: {
    fontSize: 13,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    textTransform: 'uppercase',
    color: colors.labelColor.grey,
    paddingVertical: hp('1%'),
    letterSpacing: 2,
  },
});

export default PaymentForm;
