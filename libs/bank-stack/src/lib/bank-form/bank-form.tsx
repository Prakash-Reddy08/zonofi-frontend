import {
  FloatingLabelInput,
  colors,
  fontConfig,
  Button,
  ButtonVariants,
  ToastComponent,
} from '@zonofi/design-system';
import { ErrorVariants, Strings } from '@zonofi/helpers';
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
import {
  bankAccountNumberValidate,
  valueRequired,
  InputKeyboardType,
  bankIFSCValidate,
  UPIValidate,
} from '@zonofi/helpers';
/* eslint-disable-next-line */
export interface BankFormProps {
  navigateToBankUPISuccessScreen: () => void;
}

// eslint-disable-next-line no-empty-pattern
export const BankForm: React.FC<BankFormProps> = ({
  navigateToBankUPISuccessScreen,
}) => {
  const [accountNumber, setAccountNumber] = useState('');
  const [IFSCCode, setIFSCCode] = useState('');
  const [accountNumberCopy, setAccountNumberCopy] = useState('');
  const [createBankAccount, createBankAccountResponse] =
    useCreateBankAccountMutation();
  const [areAccountNumbersEqual, setAreAccountNumbersEqual] = useState(false);
  const custInviteData = getCustomerInvite(store.getState());
  const [getBankAccount, getBankAccountResponse] =
    useLazyGetBankAccountsQuery();
  const [bankDetails, setBankDetails] = useState<BankAccount>();
  const [errorMsg, setErrorMsg] = useState('');
  const [openToast, setOpenToast] = useState(false);
  const [errorType, setErrorType] = useState(ErrorVariants.DANGER);
  const [isValidBankNumber, setIsValidBankNumber] = useState(false);
  const [isValidBankNumberCopy, setIsValidBankNumberCopy] = useState(false);
  const [isValidIFSC, setIsValidIFSC] = useState(false);

  useEffect(() => {
    if (accountNumberCopy) {
      if (accountNumberCopy === accountNumber) setAreAccountNumbersEqual(true);
      else setAreAccountNumbersEqual(false);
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
    if (createBankAccountResponse.isError && createBankAccountResponse.error) {
      setOpenToast(true);
      //@ts-ignore
      setErrorMsg(createBankAccountResponse?.error?.data?.message);
    } else if (
      createBankAccountResponse?.isSuccess &&
      createBankAccountResponse?.data
    ) {
      navigateToBankUPISuccessScreen();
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
      setErrorType(ErrorVariants.WARNING);
      setErrorMsg('Account Number Must Match');
      setOpenToast(true);
    }
  };

  return (
    <>
      <View style={styles.formContainer}>
        <View>
          <Text style={styles.headingStyle}>
            {Strings.ENTER_YOUR_BANK_DETAILS}
          </Text>
          <FloatingLabelInput
            mode={'flat'}
            label={Strings.BANK_ACCOUNT_NUMBER}
            initialValue={bankDetails ? bankDetails.accountNumber : ''}
            outlineColor={colors.darkGreyBorderColor.color}
            validationRules={[valueRequired, bankAccountNumberValidate]}
            keyboardType={InputKeyboardType.NUMBER}
            labelStyle={{ color: colors.labelColor.grey, fontSize: 14 }}
            mask={{
              mask: '999999999999999999',
            }}
            onUnmaskedText={(value) => {
              setAccountNumber(value);
            }}
            onValidate={(isValid) => {
              setIsValidBankNumber(isValid);
            }}
            maxLength={18}
            disabled={bankDetails ? true : false}
          />
          <FloatingLabelInput
            mode={'flat'}
            label={Strings.RE_ENTER_BANK_ACCOUNT_NUMBER}
            initialValue={bankDetails ? bankDetails.accountNumber : ''}
            outlineColor={colors.darkGreyBorderColor.color}
            labelStyle={{ color: colors.labelColor.grey, fontSize: 14 }}
            validationRules={[valueRequired, bankAccountNumberValidate]}
            keyboardType={InputKeyboardType.NUMBER}
            mask={{
              mask: '999999999999999999',
            }}
            onValidate={(isValid) => {
              setIsValidBankNumberCopy(isValid);
            }}
            onUnmaskedText={(value) => {
              setAccountNumberCopy(value);
            }}
            pasteDisabled={true}
            maxLength={18}
            disabled={bankDetails ? true : false}
          />
          <FloatingLabelInput
            mode={'flat'}
            label={Strings.BANK_IFSC}
            initialValue={bankDetails ? bankDetails.IFSCCode : ''}
            outlineColor={colors.darkGreyBorderColor.color}
            validationRules={[valueRequired, bankIFSCValidate]}
            labelStyle={{ color: colors.labelColor.grey, fontSize: 14 }}
            mask={{
              mask: 'SSSSSSSSSSS',
            }}
            autoCapitalize={true}
            onValidate={(isValid) => {
              setIsValidIFSC(isValid);
            }}
            onUnmaskedText={(value) => {
              setIFSCCode(value.toLocaleUpperCase());
            }}
            disabled={bankDetails ? true : false}
            maxLength={11}
          />
        </View>
        <View>
          <Button
            variant={ButtonVariants.gradient_filled_action}
            text={Strings.PROCEED_ADD_BANK_BUTOON}
            onPress={() =>
              !bankDetails &&
              isValidBankNumber &&
              isValidBankNumberCopy &&
              isValidIFSC &&
              handleBankAccountClick()
            }
            gradientColors={
              bankDetails ||
              !(isValidBankNumber && isValidBankNumberCopy && isValidIFSC)
                ? [
                    colors.blackLinearGradient.firstcolor,
                    colors.blackLinearGradient.secondcolor,
                  ]
                : [
                    colors.teritiaryButtonBackgroundColor.firstcolor,
                    colors.teritiaryButtonBackgroundColor.secondcolor,
                  ]
            }
            style={styles.buttonStyle}
          />
        </View>
      </View>
      {
        <ToastComponent
          variant={errorType}
          dismiss={() => {
            setOpenToast(false);
          }}
          bodyText={errorMsg}
          headerText={'Error'}
          trigger={openToast}
        />
      }
    </>
  );
};

const styles = StyleSheet.create({
  formContainer: {
    height: hp(60),
    width: wp(90),
    justifyContent: 'space-between',
  },
  headingStyle: {
    fontSize: 20,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    color: colors.zonoWhite.color,
    paddingVertical: hp('1%'),
  },
  buttonStyle: {
    paddingVertical: hp(1),
  },
});
export default BankForm;
