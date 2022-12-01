import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { Button } from '@zonofi/seller-design-system';
import {
  getKycData,
  getWorkspaceId,
  showToast,
  useUpdateBankDetailsMutation,
} from '@zonofi/seller-rtk-store';
import { useAppSelector } from '@zonofi/seller-utilities';
import {
  bankAccountNumberValidate,
  bankIFSCValidate,
  colors,
  ErrorVariants,
  FloatingLabelInput,
  fontConfig,
  heightPercentageToDPBoundsViewPort as hvp,
  InputKeyboardType,
  KYCStatus,
  Strings,
  valueRequired,
} from '@zonofi/shared';
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { useDispatch } from 'react-redux';
import { BankConfirmModal } from '../bank-confirm-modal/bank-confirm-modal';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
/* eslint-disable-next-line */
export interface BankDetailsProps {
  currentStep: number;
  setCurrentStep: (step: number) => void;
  // navigate: () => void;
}

export const BankDetails: React.FC<BankDetailsProps> = ({
  currentStep,
  setCurrentStep,
  // navigate,
}) => {
  const bottomSheetModalRef = React.useRef<BottomSheetModal>(null);
  const presentModal = React.useCallback(() => {
    bottomSheetModalRef.current?.present();
  }, []);
  const closeModal = React.useCallback(() => {
    bottomSheetModalRef.current?.close();
  }, []);

  const workspaceId = useAppSelector(getWorkspaceId);
  const kycData = useAppSelector(getKycData);
  const [bankAccount, setBankAccount] = useState(
    kycData?.kycSteps?.find((x) => x.kycStepType === KYCStatus.BANK)
      ?.bankAccountNumber ?? ''
  );
  const [ifsc, setIfsc] = useState(
    kycData?.kycSteps?.find((x) => x.kycStepType === KYCStatus.BANK)
      ?.IFSCCode ?? ''
  );
  const [isBankAccountValid, setIsBankAccountValid] = useState(
    kycData?.kycSteps?.find((x) => x.kycStepType === KYCStatus.BANK)
      ?.bankAccountNumber
      ? true
      : false
  );
  const [isIfscValid, setIsIfscValid] = useState(
    kycData?.kycSteps?.find((x) => x.kycStepType === KYCStatus.BANK)?.IFSCCode
      ? true
      : false
  );
  const dispatch = useDispatch();

  const [post, response] = useUpdateBankDetailsMutation();

  const onSubmit = () => {
    if (isBankAccountValid && isIfscValid) {
      post({
        workspaceId: workspaceId,
        accountNumber: bankAccount,
        IFSCCode: ifsc,
        isUsedForSettlement: true,
      });
    }
  };

  useEffect(() => {
    if (response.isSuccess && response.data) {
      setCurrentStep(kycData?.kycSteps.length === 3 ? 3 : currentStep + 1);
    } else if (
      response.error &&
      //@ts-ignore
      response.error.data &&
      //@ts-ignore
      response.error.data.message
    ) {
      //@ts-ignore
      if (response.error.data.message === Strings.ACCOUNT_ALREADY_VERIFIED) {
        setCurrentStep(currentStep + 1);
      } else {
        dispatch(
          showToast({
            canDisplay: true,
            //@ts-ignore
            message: response.error.data.message,
            responseStatus: 'ERROR',
            type: ErrorVariants.WARNING,
          })
        );
      }
    }
  }, [response]);

  return (
    <View style={styles.container}>
      <View>
        <View style={styles.headingContainer}>
          <Text style={styles.header}>{Strings.BANK_HEADER}</Text>
          <Text style={styles.subheader}>{Strings.BANK_SUB_HEADER}</Text>
        </View>
        <KeyboardAwareScrollView enableOnAndroid={true}>
          <Text style={styles.stepsText}>
            {Strings.BANK_ACCOUNT_NUMBER_STEP}
          </Text>
          <FloatingLabelInput
            initialValue={bankAccount}
            label={Strings.BANK_ACCOUNT_NUMBER}
            validationRules={[valueRequired, bankAccountNumberValidate]}
            onChangeText={(text) => setBankAccount(text)}
            onValidate={(isValid, text) => setIsBankAccountValid(isValid)}
            cursorHidden={false}
            keyboardType={InputKeyboardType.NUMBER}
            maxLength={18}
          />
          <Text style={styles.stepsText}>{Strings.BANK_IFSC_CODE}</Text>
          <FloatingLabelInput
            initialValue={ifsc}
            label={Strings.IFSC_CODE}
            validationRules={[valueRequired, bankIFSCValidate]}
            onChangeText={(text) => setIfsc(text)}
            onValidate={(isValid, text) => setIsIfscValid(isValid)}
            cursorHidden={false}
            maxLength={11}
          />
          {/* <Text style={styles.find} onPress={navigate}>
          {Strings.FIND_IFSC}
        </Text> */}
        </KeyboardAwareScrollView>
      </View>
      <Button
        variant={isBankAccountValid && isIfscValid ? 'gradient' : 'plain'}
        text={Strings.CONTINUE}
        disabled={!(isBankAccountValid && isIfscValid)}
        onPress={presentModal}
      />
      <BankConfirmModal
        ref={bottomSheetModalRef}
        onCancel={closeModal}
        onConfirm={onSubmit}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: wp(3),
    flex: 1,
    justifyContent: 'space-between',
  },
  headingContainer: {
    paddingVertical: hp(2),
  },
  header: {
    ...fontConfig.default.regular,
    fontSize: 18,
    color: colors.white.color,
    lineHeight: 21,
  },
  subheader: {
    ...fontConfig.default.regular,
    fontSize: 12,
    color: colors.manatee.color,
    lineHeight: 30,
  },
  stepsText: {
    ...fontConfig.default.regular,
    fontSize: 16,
    color: colors.white.color,
    lineHeight: 21,
    marginTop: hvp(30),
  },
  find: {
    ...fontConfig.default.condensedSemiBold,
    fontSize: 12,
    color: colors.paleCyan.color,
    textAlign: 'right',
  },
});

export default BankDetails;
