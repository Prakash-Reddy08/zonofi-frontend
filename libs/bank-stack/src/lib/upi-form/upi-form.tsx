import {
  ZlabelInput,
  fontConfig,
  colors,
  FloatingLabelInput,
  Button,
  ButtonVariants,
} from '@zonofi/design-system';
import { ErrorVariants, Strings, valueRequired, UPIValidate } from '@zonofi/helpers';
import {
  BankAccount,
  CreateBankAccountResponse,
  CreateUpiAccountRequest,
  getCustomerInvite,
  store,
  useCreateUPIAccountMutation,
  useLazyGetUPIAccountsQuery,
} from '@zonofi/store';
import React, { useState } from 'react';
import { useEffect } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface UpiFormProps {
  navigateToBankUPISuccessScreen: () => void;
}

// eslint-disable-next-line no-empty-pattern
export const UpiForm: React.FC<UpiFormProps> = ({
  navigateToBankUPISuccessScreen,
}) => {
  const [createUPIAccount, createUPIAccountResponse] =
    useCreateUPIAccountMutation();
  const custInviteData = getCustomerInvite(store.getState());
  const [getUPIAccount, getUPIAccountResponse] = useLazyGetUPIAccountsQuery();
  const [upiDetails, setUPIDetails] = useState<BankAccount>();
  const [upiAccount, setUPIAccount] = useState('');
  const [upiAccountResponse, setUpiAccountResponse] =
    useState<CreateBankAccountResponse>();
  const [upiId, setUpiID] = useState('');
  const [isValidUpiID, setIsValidUpiID] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [openToast, setOpenToast] = useState(false);
  const [errorType, setErrorType] = useState(ErrorVariants.DANGER);

  useEffect(() => {
    if (custInviteData && custInviteData?.buyer) {
      getUPIAccount({
        id: custInviteData?.buyer?.workspaceId,
      });
    }
  }, [custInviteData]);

  useEffect(() => {
    if (getUPIAccountResponse.isSuccess && getUPIAccountResponse.data) {
      if (
        getUPIAccountResponse.data?.statusCode == 200 &&
        getUPIAccountResponse.data?.bankAccounts?.length > 0
      ) {
        //considering buyer can have only one account
        setUPIDetails(getUPIAccountResponse?.data?.bankAccounts[0]);
      }
    }
  }, [getUPIAccountResponse]);

  useEffect(() => {
    if (createUPIAccountResponse.isSuccess && createUPIAccountResponse.data) {
      setUpiAccountResponse(createUPIAccountResponse.data);
    }
  }, [createUPIAccountResponse]);

  const handleUPIAccountClick = () => {
    if (custInviteData?.buyer) {
      createUPIAccount({
        workspaceId: custInviteData?.buyer?.workspaceId,
        upiId: upiId,
      });
    } else {
      //wil display in Toast
    }
  };

  return (
    <View>
      <Text style={styles.headingStyle}>{Strings.ENTER_YOUR_UPI}</Text>
      <View style={styles.inputContainer}>
        <FloatingLabelInput
          mode={'flat'}
          label={Strings.ENTER_YOUR_UPI}
          initialValue={upiDetails ? upiDetails.upiId : ''}
          outlineColor={colors.darkGreyBorderColor.color}
          validationRules={[valueRequired, UPIValidate]}
          placeholder={Strings.UPI_PLACE_HOLDER}
          labelStyle={{ color: colors.labelColor.grey, fontSize: 14 }}
          onChangeText={(value) => {
            setUPIAccount(value);
          }}
          onValidate={(isValid) => {
            setIsValidUpiID(isValid);
          }}
          disabled={upiDetails ? true : false}
        />
      </View>
      <View style={styles.buttonContainer}>
        <Button
          variant={ButtonVariants.gradient_filled_action}
          text={Strings.PROCEED_ADD_BANK_BUTOON}
          onPress={() => !upiDetails && isValidUpiID && handleUPIAccountClick()}
          gradientColors={
            upiDetails || !isValidUpiID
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
  inputContainer: {
    marginVertical: hp('1%'),
  },
  buttonContainer: {
    marginTop: hp('30%'),
    marginBottom: hp('1%'),
  },
});

export default UpiForm;
