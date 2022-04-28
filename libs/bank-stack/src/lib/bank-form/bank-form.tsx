import {
  FloatingLabelInput,
  colors,
  fontConfig,
  Button,
  ButtonVariants,
  ToastComponent,
  InputForm,
} from '@zonofi/design-system';
import {
  ErrorVariants,
  FormValue,
  getValueFromKey,
  Inputs,
  Strings,
} from '@zonofi/helpers';
import {
  BankAccount,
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
} from '@zonofi/helpers';
/* eslint-disable-next-line */
export interface BankFormProps {
  navigateToBankUPISuccessScreen: () => void;
}

enum InputFormKeys {
  BANK_ACCOUNT = 'bank-account',
  RE_ENTER_BANK_ACCOUNT = 're-enter-bank-account',
  IFSC = 'ifsc',
}

// eslint-disable-next-line no-empty-pattern
export const BankForm: React.FC<BankFormProps> = ({
  navigateToBankUPISuccessScreen,
}) => {
  const [createBankAccount, createBankAccountResponse] =
    useCreateBankAccountMutation();
  const custInviteData = getCustomerInvite(store.getState());
  const [getBankAccount, getBankAccountResponse] =
    useLazyGetBankAccountsQuery();
  const [bankDetails, setBankDetails] = useState<BankAccount>();
  const [errorState, setErrorState] = useState({
    errorMsg: '',
    errorType: ErrorVariants.DANGER,
  });
  const [openToast, setOpenToast] = useState(false);
  const [formValues, setFormValues] = useState<FormValue[]>([]);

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
      setErrorState({
        ...errorState,
        errorMsg: createBankAccountResponse?.error?.data?.message,
      });
    } else if (
      createBankAccountResponse?.isSuccess &&
      createBankAccountResponse?.data
    ) {
      navigateToBankUPISuccessScreen();
    }
  }, [createBankAccountResponse]);

  const handleBankAccountClick = () => {
    const accountNumber = getValueFromKey(
      InputFormKeys.BANK_ACCOUNT,
      formValues
    )?.value;
    const reEnteredAccountNumber = getValueFromKey(
      InputFormKeys.RE_ENTER_BANK_ACCOUNT,
      formValues
    )?.value;
    const IFSCCode = getValueFromKey(InputFormKeys.IFSC, formValues)?.value;
    if (accountNumber === reEnteredAccountNumber) {
      if (custInviteData?.buyer) {
        createBankAccount({
          accountNumber: accountNumber,
          IFSCCode: IFSCCode,
          workspaceId: custInviteData?.buyer?.workspaceId,
          isUsedForCashBack: true,
        });
      }
    } else {
      setErrorState({
        errorMsg: 'Account Number Must Match',
        errorType: ErrorVariants.WARNING,
      });
      setOpenToast(true);
    }
  };

  const InputFormValues: Inputs[] = [
    {
      key: InputFormKeys.BANK_ACCOUNT,
      label: Strings.BANK_ACCOUNT_NUMBER,
      initialValue: bankDetails ? bankDetails.accountNumber : '',
      validationRules: [valueRequired, bankAccountNumberValidate],
      inputKeyBoardType: InputKeyboardType.NUMBER,
      mask: '999999999999999999',
      maxLength: 18,
      disabled: bankDetails ? true : false,
    },
    {
      key: InputFormKeys.RE_ENTER_BANK_ACCOUNT,
      label: Strings.RE_ENTER_BANK_ACCOUNT_NUMBER,
      initialValue: bankDetails ? bankDetails.accountNumber : '',
      validationRules: [valueRequired, bankAccountNumberValidate],
      inputKeyBoardType: InputKeyboardType.NUMBER,
      mask: '999999999999999999',
      maxLength: 18,
      disabled: bankDetails ? true : false,
    },
    {
      key: InputFormKeys.IFSC,
      label: Strings.Strings.BANK_IFSC,
      initialValue: bankDetails ? bankDetails.IFSCCode : '',
      validationRules: [valueRequired, bankIFSCValidate],
      inputKeyBoardType: InputKeyboardType.NUMBER,
      mask: 'SSSSSSSSSSS',
      maxLength: 11,
      disabled: bankDetails ? true : false,
    },
  ];

  return (
    <>
      <View style={styles.formContainer}>
        <View>
          <Text style={styles.headingStyle}>
            {Strings.ENTER_YOUR_BANK_DETAILS}
          </Text>
          <InputForm
            inputs={InputFormValues}
            onValuesChanged={(values) => {
              setFormValues(values);
            }}
          />
        </View>
        <View>
          <Button
            variant={ButtonVariants.gradient_filled_action}
            text={Strings.PROCEED_ADD_BANK_BUTOON}
            onPress={() =>
              !bankDetails &&
              getValueFromKey(InputFormKeys.BANK_ACCOUNT, formValues)
                ?.isValid &&
              getValueFromKey(InputFormKeys.RE_ENTER_BANK_ACCOUNT, formValues)
                ?.isValid &&
              getValueFromKey(InputFormKeys.IFSC, formValues)?.isValid &&
              handleBankAccountClick()
            }
            gradientColors={
              bankDetails ||
              !(
                getValueFromKey(InputFormKeys.BANK_ACCOUNT, formValues)
                  ?.isValid &&
                getValueFromKey(InputFormKeys.RE_ENTER_BANK_ACCOUNT, formValues)
                  ?.isValid &&
                getValueFromKey(InputFormKeys.IFSC, formValues)?.isValid
              )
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
      </View>
      {
        <ToastComponent
          variant={errorState.errorType}
          dismiss={() => {
            setOpenToast(false);
          }}
          bodyText={errorState.errorMsg}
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
});
export default BankForm;
