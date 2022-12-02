import React, { useEffect, useState } from 'react';
import { KycStackNavProps } from '../../../navigation';
import { StyleSheet } from 'react-native';
import { GradientView } from '@zonofi/shared';
import {
  BusinessDetails,
  KycSteps,
  AadharCardDetails,
  BankDetails,
  KycDetailsConfirmation,
  EkycBottomModal,
} from '@zonofi/seller-onboarding-stack';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';
import {
  getEkycModalState,
  getWorkspace,
  updateEkycModalState,
  updateKycData,
  updateKycSummary,
  useLazyGetKycDetailsQuery,
  useLazyGetKycSummaryQuery,
} from '@zonofi/seller-rtk-store';
import { useAppSelector } from '@zonofi/seller-utilities';
import { useDispatch } from 'react-redux';
import _ from 'lodash';
import { BlurView } from '@react-native-community/blur';

export const KycStepsScreen: React.FC<KycStackNavProps<'KycStepsScreen'>> = ({
  navigation,
}) => {
  // const navigateToAadharOtpScreen = () => {
  //   //@ts-ignore
  //   navigation.navigate(SELLER_NATIVE_APP_ROUTES.AADHAR_OTP_SCREEN);
  //   setCurrentStep(currentStep + 1);
  // };

  // const navigateToFindIfsc = () => {
  //   //@ts-ignore
  //   navigation.navigate(SELLER_NATIVE_APP_ROUTES.FIND_IFSC_SCREEN);
  // };

  const navigateToSubmissionScreen = () => {
    //@ts-ignore
    navigation.navigate(SELLER_NATIVE_APP_ROUTES.KYC_SUBMISSION_SCREEN);
  };

  const workspace = useAppSelector(getWorkspace);
  const workspaceId = workspace.id;
  const [currentStep, setCurrentStep] = useState(0);
  const dispatch = useDispatch();
  const [fetch, response] = useLazyGetKycDetailsQuery();
  const [fetchSummary, summaryResponse] = useLazyGetKycSummaryQuery();
  const ekycModal = useAppSelector(getEkycModalState);

  const navigateToKyc = () => {
    dispatch(updateEkycModalState(false));
  };

  const closeModal = () => {
    //@ts-ignore
    navigation.navigate(SELLER_NATIVE_APP_ROUTES.BOTTOMNAVIGATIONSTACK, {
      screen: SELLER_NATIVE_APP_ROUTES.HOMESTACK,
    });
  };

  useEffect(() => {
    fetch({ workspaceId: workspaceId, includeStep: true });
    fetchSummary({ workspaceId: workspaceId });
  }, [currentStep, workspaceId]);

  useEffect(() => {
    setCurrentStep(response.data?.kycSteps?.length ?? 0);
  }, [response.data?.kycSteps?.length]);

  useEffect(() => {
    if (
      response.isSuccess &&
      response.data &&
      summaryResponse.isSuccess &&
      summaryResponse.data
    ) {
      dispatch(updateKycData(response.data));
      dispatch(updateKycSummary(summaryResponse.data));
    }
  }, [response, summaryResponse]);

  const renderStepScreen = (step: number) => {
    switch (step) {
      case 0:
        return (
          <BusinessDetails
            currentStep={currentStep}
            setCurrentStep={setCurrentStep}
          />
        );
      case 1:
        return (
          <AadharCardDetails
            currentStep={currentStep}
            setCurrentStep={setCurrentStep}
            // navigate={navigateToAadharOtpScreen}
          />
        );
      case 2:
        return (
          <BankDetails
            currentStep={currentStep}
            setCurrentStep={setCurrentStep}
            // navigate={navigateToFindIfsc}
          />
        );
      case 3:
        return (
          <KycDetailsConfirmation
            setCurrentStep={setCurrentStep}
            navigate={navigateToSubmissionScreen}
          />
        );
      default:
        return null;
    }
  };

  return (
    <GradientView>
      <KycSteps currentStep={currentStep} />
      {renderStepScreen(currentStep)}
      {ekycModal && (
        <>
          <BlurView
            style={StyleSheet.absoluteFillObject}
            blurType="dark"
            blurAmount={10}
            reducedTransparencyFallbackColor="white"
          />
          <EkycBottomModal navigate={navigateToKyc} closeModal={closeModal} />
        </>
      )}
    </GradientView>
  );
};

const styles = StyleSheet.create({});
