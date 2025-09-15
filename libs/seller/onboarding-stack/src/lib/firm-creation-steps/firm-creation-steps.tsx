import { Environment, colors } from '@zonofi/shared';
import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import FirmStepHeader from '../firm-step-header/firm-step-header';
import FirmCreationForm from '../firm-creation-form/firm-creation-form';
import ErpDetailsForm from '../erp-details-form/erp-details-form';
import {
  WorkspacePostRequest,
  getCustomerInvite,
  getRefreshToken,
  getToken,
  useAppSelector,
  useCreateWorkspaceMutation,
  useRegenerateTokenMutation,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import MapWrapper from '../map-wrapper/map-wrapper';
import { getConfigValue } from '@zonofi/common';

/* eslint-disable-next-line */
export interface FirmCreationStepsProps {
  navigateToSuccess: (id: string) => void;
  isHideMapLocationStep?: boolean;
}

export const FirmCreationSteps: React.FC<FirmCreationStepsProps> = ({
  navigateToSuccess,
  isHideMapLocationStep = false,
}) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [editable, setEditable] = useState(false);

  const onBack = () => setCurrentStep(currentStep - 1);
  const onNext = () => setCurrentStep(currentStep + 1);

  const renderComponent = () => {
    switch (currentStep) {
      case 0:
        return (
          <FirmCreationForm
            editable={editable}
            setEditable={setEditable}
            firmData={data}
            setFirmData={setData}
            onSubmit={onSubmit}
          />
        );
      case 1:
        return (
          <ErpDetailsForm
            navigate={
              isHideMapLocationStep
                ? () => navigateToSuccess(workspaceId)
                : onNext
            }
            workspaceId={workspaceId}
          />
        );
      case 2:
        return (
          <MapWrapper
            navigate={navigateToSuccess}
            firmData={data}
            workspaceId={workspaceId}
          />
        );
      default:
        return null;
    }
  };

  const inviteData = useAppSelector(getCustomerInvite);
  const firmDetails = inviteData?.inviteDetails;
  const [post, response] = useCreateWorkspaceMutation();
  const [regenerateToken] = useRegenerateTokenMutation();
  const token = useAppSelector(getToken);
  const refreshToken = useAppSelector(getRefreshToken);
  const [workspaceId, setWorkspaceId] = useState('');
  const [data, setData] = useState<WorkspacePostRequest>({
    spaceName: firmDetails?.companyName ?? '',
    companyName: firmDetails?.companyName ?? '',
    address: {
      formatted:
        !_.isEmpty(firmDetails?.physicalAddress.address1) &&
        !_.isEmpty(firmDetails?.physicalAddress.address2)
          ? `${firmDetails?.physicalAddress.address1}, ${firmDetails?.physicalAddress.address2}`
          : !_.isEmpty(firmDetails?.physicalAddress.address1)
            ? firmDetails?.physicalAddress.address1
            : !_.isEmpty(firmDetails?.physicalAddress.address2)
              ? firmDetails?.physicalAddress.address2
              : '',
      state: firmDetails?.state?.name,
      country: 'India',
      city: firmDetails?.cityName ?? '',
      postcode: firmDetails?.postalCode ?? '',
    },
  });

  const onSubmit = () => {
    setEditable && setEditable(false);
    post({
      companyName: data.companyName,
      spaceName: data.companyName,
      companyEmail: inviteData?.buyer.email,
      gstin: firmDetails?.gstin,
      isoCountryCode: 'IN',
      defaultCurrencyCode: 'INR',
      timeZone: 'Asia/Kolkata',
      address: data.address,
    });
  };

  const isPharmconnect = getConfigValue('ENV') === Environment.PHARM_CONNECT;

  useEffect(() => {
    if (response.isSuccess && response.data) {
      setWorkspaceId(response.data.id);
      if (token && refreshToken) {
        regenerateToken({ token: token, refreshToken: refreshToken });
      }
      if (isPharmconnect) {
        onNext();
      } else {
        navigateToSuccess(response.data.id);
      }
    }
  }, [response]);

  return (
    <View style={styles.container}>
      <View style={{ marginTop: hp(-12) }}>
        <FirmStepHeader
          firmDetailsEdit={editable}
          currentStep={currentStep}
          onBack={onBack}
          onNext={
            currentStep === (isHideMapLocationStep ? 1 : 2)
              ? () => navigateToSuccess(workspaceId)
              : onNext
          }
          isHideMapLocationStep={isHideMapLocationStep}
        />
      </View>
      <ScrollView style={styles.scrollContainer}>
        {renderComponent()}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.white.color,
    width: wp(90),
    alignSelf: 'center',
    borderRadius: 22,
  },
  scrollContainer: {
    marginBottom: hp(3),
    marginHorizontal: wp(3),
    paddingHorizontal: wp(3),
  },
});

export default FirmCreationSteps;
