import {
  ZlabelInput,
  fontConfig,
  colors,
  FloatingLabelInput,
  Button,
  ButtonVariants,
  ToastComponent,
} from '@zonofi/design-system';
import {
  ErrorVariants,
  Strings,
  valueRequired,
  UPIValidate,
} from '@zonofi/helpers';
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
import _, { isEmpty } from 'lodash';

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
    if (
      custInviteData &&
      custInviteData?.buyer &&
      custInviteData?.buyer.workspaceId
    ) {
      getUPIAccount({
        id: custInviteData?.buyer?.workspaceId,
      });
    }
  }, [custInviteData]);

  useEffect(() => {
    if (getUPIAccountResponse.isSuccess && getUPIAccountResponse.data) {
      if (
        getUPIAccountResponse.data?.statusCode == 200 &&
        !_.isEmpty(getUPIAccountResponse.data?.bankAccounts)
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

  useEffect(() => {
    if (createUPIAccountResponse.isError && createUPIAccountResponse.error) {
      setOpenToast(true);
      // setErrorMsg(createUPIAccountResponse?.error?.data?.message);
      //@ts-ignore
    } else if (
      createUPIAccountResponse?.isSuccess &&
      createUPIAccountResponse?.data
    ) {
      navigateToBankUPISuccessScreen();
    }
  }, [createUPIAccountResponse]);

  const handleUPIAccountClick = () => {
    if (
      custInviteData &&
      custInviteData?.buyer &&
      custInviteData?.buyer.workspaceId
    ) {
      createUPIAccount({
        workspaceId: custInviteData?.buyer?.workspaceId,
        upiId: upiId,
      });
    } else {
      //wil display in Toast
      setErrorType(ErrorVariants.WARNING);
      setErrorMsg('UPI Account Number Must Be Valid');
      setOpenToast(true);
    }
  };

  return (
    <>
      <View style={styles.formContainer}>
        <View>
          <Text style={styles.headingStyle}>{Strings.ENTER_YOUR_UPI}</Text>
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
        <View>
          <Button
            variant={ButtonVariants.gradient_filled_action}
            text={Strings.PROCEED_ADD_BANK_BUTOON}
            onPress={() => handleUPIAccountClick()}
            gradientColors={
              !isValidUpiID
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

export default UpiForm;
