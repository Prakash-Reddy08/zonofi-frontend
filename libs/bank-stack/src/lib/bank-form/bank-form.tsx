import {
  FloatingLabelInput,
  colors,
  fontConfig,
  Button,
  ButtonVariants,
} from '@zonofi/design-system';
import { Strings } from '@zonofi/helpers';
import {
  BankAccount,
  CreateBankAccountResponse,
  GetBankAccountResponse,
  getCustomerInvite,
  store,
  useCreateBankAccountMutation,
  useLazyGetBankAccountsQuery,
} from '@zonofi/store';
import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface BankFormProps {}

// eslint-disable-next-line no-empty-pattern
export const BankForm: React.FC<BankFormProps> = ({}) => {
  const [accountNumber, setAccountNumber] = useState('');
  const [IFSCCode, setIFSCCode] = useState('');
  const [accountNumberCopy, setAccountNumberCopy] = useState('');
  const [createBankAccount, createBankAccountResponse] =
    useCreateBankAccountMutation();
  const [areAccountNumbersEqual, setAreAccountNumbersEqual] = useState(false);
  const custInviteData = getCustomerInvite(store.getState());
  const [bankAccountResponse, setBankAccountResponse] = useState<CreateBankAccountResponse>();
  const [getBankAccount, getBankAccountResponse] = useLazyGetBankAccountsQuery();
  const [bankDetails, setBankDetails] = useState<BankAccount>();

  useEffect(() => {
    if (accountNumberCopy) {
      if (accountNumberCopy == accountNumber) {
        setAreAccountNumbersEqual(true);
      }
    }
  }, [accountNumberCopy]);

  useEffect(() => {
    if (custInviteData && custInviteData?.buyer) {
      getBankAccount({
        id: custInviteData?.buyer?.workspaceId,
        isUsedForCashBack: true,
      });
    }
  }, [custInviteData]);

  useEffect(() => {
    if (getBankAccountResponse.isSuccess && getBankAccountResponse.data) {
      if (
        getBankAccountResponse.data?.statusCode == 200 &&
        getBankAccountResponse.data?.bankAccounts?.length > 0
      ) {
        //considering buyer can have only one account
        setBankDetails(getBankAccountResponse?.data?.bankAccounts[0]);
      }
    }
  }, [getBankAccountResponse]);

  useEffect(() => {
    if (createBankAccountResponse.isSuccess && createBankAccountResponse.data) {
      setBankAccountResponse(createBankAccountResponse.data);
    }
  }, [createBankAccountResponse]);

  const handleBankAccountClick = () => {
    if (areAccountNumbersEqual) {
      if (custInviteData?.buyer) {
        createBankAccount({
          accountNumber: accountNumber,
          IFSCCode: IFSCCode,
          workspaceId: custInviteData?.buyer?.workspaceId,
          isUsedForCashBack: true,
        });
      }
    } else {
      //wil display in Toast
    }
  };

  return (
    <>
      <Text style={styles.headingStyle}>{Strings.ENTER_YOUR_BANK_DETAILS}</Text>
      <View style={styles.inputContainer}>
        <FloatingLabelInput
          mode={'flat'}
          label={Strings.BANK_ACCOUNT_NUMBER}
          initialValue={bankDetails ? bankDetails.accountNumber : ''}
          outlineColor={colors.darkGreyBorderColor.color}
          validationRules={[]}
          placeholder={Strings.BANK_ACCOUNT_NUMBER}
          labelStyle={{ color: colors.labelColor.grey, fontSize: 14 }}
          onChangeText={(value) => {
            setAccountNumber(value);
          }}
          disabled = {bankDetails ? true : false}
        />
      </View>
      <View style={styles.inputContainer}>
        <FloatingLabelInput
          mode={'flat'}
          label={Strings.BANK_ACCOUNT_NUMBER}
          initialValue={bankDetails ? bankDetails.accountNumber : ''}
          outlineColor={colors.darkGreyBorderColor.color}
          validationRules={[]}
          placeholder={Strings.RE_ENTER_BANK_ACCOUNT_NUMBER}
          labelStyle={{ color: colors.labelColor.grey, fontSize: 14 }}
          onChangeText={(value) => {
            setAccountNumberCopy(value);
          }}
          disabled = {bankDetails ? true : false}
        />
      </View>
      <View style={styles.inputContainer}>
        <FloatingLabelInput
          mode={'flat'}
          label={Strings.BANK_IFSC}
          initialValue={bankDetails ? bankDetails.IFSCCode : ''}
          outlineColor={colors.darkGreyBorderColor.color}
          validationRules={[]}
          placeholder={Strings.BANK_IFSC}
          labelStyle={{ color: colors.labelColor.grey, fontSize: 14 }}
          onChangeText={(value) => {
            setIFSCCode(value);
          }}
          disabled = {bankDetails ? true : false}
        />
      </View>
      <View style={styles.buttonContainer}>
        <Button
          variant={ButtonVariants.gradient_filled_action}
          text={Strings.PROCEED_ADD_BANK_BUTOON}
          onPress={() => ( !bankDetails && handleBankAccountClick())}
          gradientColors={
            bankDetails
              ? [
                  colors.blackLinearGradient.firstcolor,
                  colors.blackLinearGradient.secondcolor,
                ]
              : [
                  colors.teritiaryButtonBackgroundColor.firstcolor,
                  colors.teritiaryButtonBackgroundColor.secondcolor,
                ]
          }
        />
      </View>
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
    marginTop: hp('12%'),
    marginBottom: hp('1%'),
  },
});
export default BankForm;
