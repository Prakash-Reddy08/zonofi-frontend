import { Button } from '@zonofi/seller-design-system';
import {
  getKycData,
  getWorkspaceId,
  showToast,
  useUpdateAadharDetailsMutation,
} from '@zonofi/seller-rtk-store';
import { useAppSelector } from '@zonofi/seller-utilities';
import {
  aadharNumberValidate,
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
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { useDispatch } from 'react-redux';

/* eslint-disable-next-line */
export interface AadharCardDetailsProps {
  currentStep: number;
  setCurrentStep: (step: number) => void;
  // navigate: () => void;
}

export const AadharCardDetails: React.FC<AadharCardDetailsProps> = ({
  currentStep,
  setCurrentStep,
  // navigate,
}) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const kycData = useAppSelector(getKycData);
  const [aadhar, setAadharNumber] = useState(
    kycData?.kycSteps?.find((x) => x.kycStepType === KYCStatus.AADHAR)
      ?.aadharNumber ?? ''
  );
  const [isValid, setIsValid] = useState(
    kycData?.kycSteps?.find((x) => x.kycStepType === KYCStatus.AADHAR)
      ?.aadharNumber
      ? true
      : false
  );
  const dispatch = useDispatch();

  const [post, response] = useUpdateAadharDetailsMutation();

  const onSubmit = () => {
    if (isValid) {
      post({ workspaceId: workspaceId, aadharNumber: aadhar });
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
  }, [response]);

  return (
    <View style={styles.container}>
      <KeyboardAwareScrollView enableOnAndroid={true}>
        <View style={styles.headingContainer}>
          <Text style={styles.header}>{Strings.AADHARCARD_HEADER}</Text>
          <Text style={styles.subheader}>{Strings.AADHARCARD_SUB_HEADER}</Text>
        </View>
        <Text style={styles.stepsText}>{Strings.AADHARCARD_NUMBER}</Text>
        <FloatingLabelInput
          initialValue={aadhar}
          label={Strings.AADHARCARD_NUMBER_PLACEHOLDER}
          validationRules={[valueRequired, aadharNumberValidate]}
          onChangeText={(text) => setAadharNumber(text)}
          onValidate={(isValid, text) => setIsValid(isValid)}
          cursorHidden={false}
          keyboardType={InputKeyboardType.NUMBER}
          maxLength={12}
        />
      </KeyboardAwareScrollView>
      <Button
        variant={isValid ? 'gradient' : 'plain'}
        text={Strings.CONTINUE}
        disabled={!isValid}
        onPress={onSubmit}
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
    // marginTop: hvp(20),
  },
});
export default AadharCardDetails;
