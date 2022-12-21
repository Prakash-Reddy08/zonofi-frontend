import { Button } from '@zonofi/seller-design-system';
import {
  getKycData,
  getWorkspaceId,
  useLazyGetKycDetailsQuery,
  useSubmitKycMutation,
} from '@zonofi/seller-rtk-store';
import { useAppSelector } from '@zonofi/seller-utilities';
import {
  colors,
  fontConfig,
  heightPercentageToDPBoundsViewPort as hvp,
  KYCStatus,
  Strings,
} from '@zonofi/shared';
import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import KycDetailsConfirmationField from '../kyc-details-confirmation-field/kyc-details-confirmation-field';

/* eslint-disable-next-line */
export interface KycDetailsConfirmationProps {
  setCurrentStep: (step: number) => void;
  navigate: () => void;
}

export const KycDetailsConfirmation: React.FC<KycDetailsConfirmationProps> = ({
  setCurrentStep,
  navigate,
}) => {
  const kycData = useAppSelector(getKycData);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchKyc, kycResponse] = useLazyGetKycDetailsQuery();
  const [post, submitResponse] = useSubmitKycMutation();

  const onSubmit = () => {
    post({ workspaceId: workspaceId });
  };

  useEffect(() => {
    if (submitResponse.isSuccess && submitResponse.data) {
      fetchKyc({ workspaceId: workspaceId, includeStep: true });
      navigate();
    }
  }, [submitResponse]);
  return (
    <View style={styles.container}>
      <View>
        <View style={styles.headingContainer}>
          <Text style={styles.header}>{Strings.CONFIRM_DETAILS_TEXT}</Text>
          <Text style={styles.subheader}>{Strings.CONFIRM_DETAILS_TEXT}</Text>
        </View>
        <KycDetailsConfirmationField
          setCurrent={setCurrentStep}
          heading={Strings.PANCARD_NUMBER_PLACEHOLDER}
          value={
            kycData?.kycSteps?.find((x) => x.kycStepType === KYCStatus.PAN)
              ?.panNumber ?? ''
          }
          step={0}
        />
        <KycDetailsConfirmationField
          setCurrent={setCurrentStep}
          heading={Strings.AADHARCARD_NUMBER_PLACEHOLDER}
          value={
            kycData?.kycSteps?.find((x) => x.kycStepType === KYCStatus.AADHAR)
              ?.aadharNumber ?? ''
          }
          step={1}
        />
        <KycDetailsConfirmationField
          setCurrent={setCurrentStep}
          heading={Strings.BANK_ACCOUNT_NUMBER}
          value={`********${kycData?.kycSteps
            ?.find((x) => x.kycStepType === KYCStatus.BANK)
            ?.bankAccountNumber?.slice(-4)}`}
          step={2}
        />
        <KycDetailsConfirmationField
          setCurrent={setCurrentStep}
          heading={Strings.IFSC_CODE}
          value={
            kycData?.kycSteps?.find((x) => x.kycStepType === KYCStatus.BANK)
              ?.IFSCCode ?? ''
          }
          step={2}
        />
      </View>
      <Button variant="gradient" text={Strings.SUBMIT} onPress={onSubmit} />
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
});

export default KycDetailsConfirmation;
