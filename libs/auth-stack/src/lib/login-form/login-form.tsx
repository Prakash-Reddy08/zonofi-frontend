import {
  ButtonVariants,
  colors,
  fontConfig,
  ZButton,
  FloatingLabelInput,
} from '@zonofi/design-system';
import {
  InputKeyboardType,
  mobileNumberValidate,
  Strings,
  valueRequired,
} from '@zonofi/helpers';
import React, { useEffect, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

import { View, Text, StyleSheet } from 'react-native';
import { Checkbox } from 'react-native-paper';
// import { Checkbox } from 'react-native-elements';
import ZLogin from 'zonofi/apps/native-app/src/assets/svgs/zono_login.svg';
import { cacheKeys, useLazySendOtpQuery } from '@zonofi/store';
// import Icon from '@zonofi/node_modules/tslib/package.json/react-native-vector-icons/FontAwesome';
// import { StackNavigationProp } from '@react-navigation/stack';
/* eslint-disable-next-line */

/* eslint-disable-next-line */
export interface LoginFormProps {
  navigateToOtpScreen: (otp: string, mobileNumber: string) => void;
}

const MASK_PATTERN = '9999999999'
export const LoginForm: React.FC<LoginFormProps> = ({
  navigateToOtpScreen,
  
}) => {
  const [checked, setChecked] = useState(false);
  const [mobileNumber, setMobileNumber] = useState('');
  const [isValid, setIsValid] = useState(false);

  const [sendOtp, response] = useLazySendOtpQuery();

  useEffect(() => {
    if (response) {
      console.log(response);
      if (response.isSuccess && response.data.otp) {
        navigateToOtpScreen(response.data.otp.toString(), mobileNumber);
      }
    }
  }, [response]);

  useFocusEffect(
    React.useCallback(() => {
      setMobileNumber('')
    }, [])
  );
  

  return (
    <View style={styles.container}>
      <View style={styles.buttonContainer}>
        <Text style={styles.primaryTextStyle}>
         {Strings.ENTER_REGISTERTED_MOBILE}
        </Text>

        <View style={styles.labelContentStyle}>
          <FloatingLabelInput
            mode="flat"
            label={Strings.MOBILE_NUMBER}
            prefixText=""
            initialValue=""
            outlineColor={colors.zonoWhite.color}
            validationRules={[valueRequired, mobileNumberValidate]}
            mask={{
              mask: MASK_PATTERN,
            }}
            prefixTextStyle={styles.prefixTextStlye}
            inputStyle={styles.inputTextStyle}
            keyboardType={InputKeyboardType.PHONE}
            maxLength={10}
            onChangeText={(value) => {
              setMobileNumber(value);
            }}
            onValidate={(isValid) => {
              setIsValid(isValid);
            }}
          />
        </View>
        <View>
          <View style={styles.termsConditionContainer}>
            <Checkbox
              color={colors.termscolor.green}
              uncheckedColor={colors.containerColor.color}
              status={checked ? 'checked' : 'unchecked'}
              onPress={() => {
                setChecked(!checked);
            
              }}
            />
            <Text style={styles.checkBoxStyling}>
              <Text style={[styles.acceptTextStyle]}>{`S `}</Text>
              <Text style={styles.secondaryTextStyle}>
                Terms &amp; Conditions 
              </Text>
              <Text style={styles.primaryTextStyle}> of Zono</Text>
            </Text>
          </View>
        </View>
      </View>

      <ZButton
        text={
          Strings.CONTINUE[0].toLocaleUpperCase() +
          Strings.CONTINUE.slice(1).toLocaleLowerCase()
        }
        variant={ButtonVariants.gradient_filled_action}
        gradientColors={
          isValid && checked
            ? [
                colors.teritiaryButtonBackgroundColor.firstcolor,
                colors.teritiaryButtonBackgroundColor.secondcolor,
              ]
            : [
                colors.blackLinearGradient.firstcolor,
                colors.blackLinearGradient.secondcolor,
              ]
        }
        onPress={() =>
          isValid &&
          sendOtp({ mobileNumber: `091${mobileNumber}`, isResend: false })
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  cardStyle: {
    margin: wp('1%'),
    paddingHorizontal: wp('7%'),
    paddingBottom: hp('7%'),
    color: colors.containerColor.color,
  },
  termsConditionContainer: {
    flexDirection: 'row'
  },
  buttonContainer: {
    // paddingTop: hp('7%'),
    marginBottom: hp('7%'),
    color: colors.containerColor.color,
  },
  prefixTextStlye: { color: colors.zonoWhite.color },
  inputTextStyle: {
    color: colors.zonoWhite.color,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
  },
  primaryTextStyle: {
    color: colors.zonoWhite.color,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontSize: 14,
    alignSelf: 'center',
    marginBottom: hp('2%'),
  },
  acceptTextStyle: {
    color: colors.zonoWhite.color,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontSize: 14,
  },
  placeholderTextStlye: { color: colors.zonoWhite.color },
  secondaryTextStyle: {
    color: colors.termscolor.green,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontSize: 14,
  },
  termsTextStyle: { color: colors.zonoWhite.color },
  // Container: {flex:1,justifyContent:"flex-start",alignItems:"flex-start",color: colors.zonoWhite.color, flexDirection: "row"},
  container: {
    margin: wp('1%'),
    paddingHorizontal: wp('5%'),
    // paddingBottom: hp('7%'),
  },
  logoContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    flex: 1,
    marginTop: hp('3%'),
    color: colors.blackLinearGradient.secondcolor,
    // width:'100%',
    // height:'80%',
    // color: colors.zonoRosePink.color,
    // width:wp('10'),
    // height:hp('10')
  },
  logoText: {
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    color: colors.zonoWhite.color,
    fontSize: 18,
    paddingLeft: 8,
    justifyContent: 'center',
    letterSpacing: 3,
  },
  logoTextRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    paddingTop: 120,
    paddingBottom: 60,
  },
  rectangle: {
    height: 103,
    width: 103,
    backgroundColor: colors.blackLinearGradient.secondcolor,
    position: 'absolute',
    zIndex: 99,
    // top: '3%',
    left: '37%',
    borderRadius: 33,
  },
  mobNumberRequestStyle: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingLeft: 60,
    paddingRight: 10,
    paddingBottom: 10,
  },
  labelContentStyle: { paddingBottom: 20 },
  checkBoxStyling: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    paddingRight: 40,
    paddingTop: 8,
    flexDirection: 'row',
    paddingBottom: 140,
  },
  // zContainer:{
  //  marginVertical:'100%'
  // }
  // containerStyles:{
  //   borderWidth: 2,
  //   paddingHorizontal: 10,
  //   backgroundColor: '#fff',
  //   borderColor: 'blue',
  //   borderRadius: 8,
  // },
  // labelStyles:{
  //   backgroundColor: '#fff',
  //   paddingHorizontal: 5,
  // },
  // inputStyles:{
  //   color: 'blue',
  //   paddingHorizontal: 10,
  // }
});
