import {
  FloatingLabelInput,
  colors,
  fontConfig,
  Button,
  ButtonVariants,
  ToastComponent,
} from '@zonofi/design-system';
import React from 'react';
import {
  distributorName,
  mobileNumberValidate,
  Strings,
  validateGSTIN,
} from '@zonofi/helpers';
import { View, StyleSheet, Text } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {
  bankAccountNumberValidate,
  valueRequired,
  InputKeyboardType,
  bankIFSCValidate,
} from '@zonofi/helpers';
/* eslint-disable-next-line */
export interface DistributorFormProps {}

// eslint-disable-next-line no-empty-pattern
export const DistributorForm: React.FC<DistributorFormProps> = ({}) => {
  // eslint-disable-next-line @typescript-eslint/no-empty-function
  const handleBankAccountClick = () => {};
  return (
    <>
      <Text style={styles.headingStyle}>
        {Strings.ENTER_YOUR_DISTRIBUTOR_DETAILS}
      </Text>
      <View style={styles.inputContainer}>
        <FloatingLabelInput
          mode={'flat'}
          label={Strings.DISTRIBUTOR_NAME}
          initialValue={''}
          outlineColor={colors.darkGreyBorderColor.color}
          validationRules={[valueRequired, distributorName]}
          labelStyle={{ color: colors.labelColor.grey, fontSize: 10 }}
          mask={{
            mask: 'SSSSSSSSSSSSSSSSSSSS',
          }}
          autoCapitalize={true}
          maxLength={20}
        />
      </View>
      <View style={styles.inputContainer}>
        <FloatingLabelInput
          mode={'flat'}
          label={Strings.DISTRIBUTOR_MOBILE_NUMBER}
          initialValue={''}
          outlineColor={colors.darkGreyBorderColor.color}
          validationRules={[valueRequired, mobileNumberValidate]}
          keyboardType={InputKeyboardType.NUMBER}
          labelStyle={{ color: colors.labelColor.grey, fontSize: 14 }}
          mask={{
            mask: '999999999999999999',
          }}
          maxLength={10}
        />
      </View>
      <View style={styles.inputContainer}>
        <FloatingLabelInput
          mode={'flat'}
          label={Strings.DISTRIBUTOR_GSTIN}
          initialValue={''}
          outlineColor={colors.darkGreyBorderColor.color}
          validationRules={[valueRequired, validateGSTIN]}
          labelStyle={{ color: colors.labelColor.grey, fontSize: 10 }}
          mask={{
            mask: 'SSSSSSSSSSSSSSSS',
          }}
          maxLength={16}
          autoCapitalize={true}
        />
      </View>
      <View style={styles.inputContainer}>
        <FloatingLabelInput
          mode={'flat'}
          label={Strings.DISTRIBUTOR_BANK_ACCOUNT_NUMBER}
          initialValue={''}
          outlineColor={colors.darkGreyBorderColor.color}
          validationRules={[valueRequired, bankAccountNumberValidate]}
          keyboardType={InputKeyboardType.NUMBER}
          labelStyle={{ color: colors.labelColor.grey, fontSize: 14 }}
          mask={{
            mask: '999999999999999999',
          }}
          maxLength={18}
        />
      </View>
      <View style={styles.inputContainer}>
        <FloatingLabelInput
          mode={'flat'}
          label={Strings.DISTRIBUTOR_REENTER_ACCOUNT_NUMBER}
          initialValue={''}
          outlineColor={colors.darkGreyBorderColor.color}
          labelStyle={{ color: colors.labelColor.grey, fontSize: 14 }}
          validationRules={[valueRequired, bankAccountNumberValidate]}
          keyboardType={InputKeyboardType.NUMBER}
          mask={{
            mask: '999999999999999999',
          }}
          maxLength={18}
        />
      </View>
      <View style={styles.inputContainer}>
        <FloatingLabelInput
          mode={'flat'}
          label={Strings.DISTRIBUTOR_IFSC_CODE}
          initialValue={''}
          outlineColor={colors.darkGreyBorderColor.color}
          validationRules={[valueRequired, bankIFSCValidate]}
          labelStyle={{ color: colors.labelColor.grey, fontSize: 10 }}
          mask={{
            mask: 'SSSSSSSSSSS',
          }}
          autoCapitalize={true}
          maxLength={11}
        />
      </View>
      <View style={styles.buttonContainer}>
        <Button
          variant={ButtonVariants.gradient_filled_action}
          text={Strings.PROCEED_ADD_BANK_BUTOON}
          onPress={() => handleBankAccountClick()}
          gradientColors={[
            colors.teritiaryButtonBackgroundColor.firstcolor,
            colors.teritiaryButtonBackgroundColor.secondcolor,
          ]}
        />
      </View>
      {/* {
          <ToastComponent
            variant={errorType}
            dismiss={() => {
              setOpenToast(false);
            }}
            bodyText={errorMsg}
            headerText={'Error'}
            trigger={openToast}
          />
        } */}
    </>
  );
};

const styles = StyleSheet.create({
  headingStyle: {
    fontSize: 20,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    color: colors.zonoWhite.color,
    paddingVertical: hp('2%'),
  },
  inputContainer: { marginTop: hp('1%') },
  buttonContainer: {
    marginTop: hp('10%'),
    marginBottom: hp('1%'),
    width: wp('90%'),
  },
  button: {
    marginBottom: hp(2),
    width: wp(90),
  },
});
export default DistributorForm;
