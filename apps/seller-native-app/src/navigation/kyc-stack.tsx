import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { OnboardingHeader } from '@zonofi/seller-onboarding-stack';
import {
  getFirmName,
  getKycStatus,
  getPrincipalInvite,
  getTeamInvites,
  getWorkspace,
} from '@zonofi/seller-rtk-store';
import { useAppSelector } from '@zonofi/seller-utilities';
import { Strings, KYCStatus } from '@zonofi/shared';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';
import _ from 'lodash';
import React from 'react';
import {
  AadharOtpScreen,
  KycStepsScreen,
  FindIfscScreen,
  KycSubmissionScreen,
} from '../screens';
import { KycStackParamList } from './stack-param-list';

const Stack = createNativeStackNavigator<KycStackParamList>();
type KycStackProps = {};

export const KycStack: React.FC<KycStackProps> = () => {
  const hasPrincipalInvite = !_.isEmpty(useAppSelector(getPrincipalInvite));
  const hasTeamInvite = !_.isEmpty(useAppSelector(getTeamInvites));
  const workspaceDetails = useAppSelector(getWorkspace);
  const firmName = workspaceDetails
    ? workspaceDetails?.businessDetails?.companyName
    : useAppSelector(getFirmName);
  const kycStatus = useAppSelector(getKycStatus);

  return (
    <Stack.Navigator>
      {[KYCStatus.APPROVED, KYCStatus.REJECTED, KYCStatus.SUBMIT].includes(
        kycStatus
      ) ? (
        <Stack.Screen
          name={SELLER_NATIVE_APP_ROUTES.KYC_SUBMISSION_SCREEN}
          component={KycSubmissionScreen}
          options={{
            header: ({ navigation }) => {
              return (
                <OnboardingHeader
                  title={Strings.KYC_PROCESS}
                  navigation={navigation}
                  isKyc={true}
                />
              );
            },
          }}
        />
      ) : (
        <Stack.Screen
          name={SELLER_NATIVE_APP_ROUTES.KYC_STEPS_SCREEN}
          component={KycStepsScreen}
          options={{
            header: ({ navigation }) => {
              return (
                <OnboardingHeader
                  title={Strings.KYC_PROCESS}
                  navigation={navigation}
                  subHeader={firmName}
                  isKyc={true}
                />
              );
            },
          }}
        />
      )}
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.AADHAR_OTP_SCREEN}
        component={AadharOtpScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.FIND_IFSC_SCREEN}
        component={FindIfscScreen}
        options={{
          header: ({ navigation }) => {
            return (
              <OnboardingHeader
                title={Strings.SEARCH_IFSC}
                navigation={navigation}
                subHeader={Strings.SEARCH_IFSC_INSTRUCTION}
                isKyc={true}
              />
            );
          },
        }}
      />
    </Stack.Navigator>
  );
};
