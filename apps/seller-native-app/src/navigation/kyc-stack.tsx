import { createNativeStackNavigator } from '@react-navigation/native-stack';

import {
  getEkycModalState,
  getKycStatus,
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
import { OnboardingHeader } from '@zonofi/seller-auth-stack-native';

const Stack = createNativeStackNavigator<KycStackParamList>();
type KycStackProps = {};

export const KycStack: React.FC<KycStackProps> = () => {
  const workspaceDetails = useAppSelector(getWorkspace);
  const firmName = workspaceDetails?.businessDetails?.companyName;
  const kycStatus = useAppSelector(getKycStatus);
  const hasPrincipal = !_.isEmpty(workspaceDetails.principal);
  const ekycModal = useAppSelector(getEkycModalState);

  return (
    <Stack.Navigator>
      {[KYCStatus.APPROVED, KYCStatus.SUBMIT].includes(kycStatus) ? (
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
                  allowBack={hasPrincipal}
                />
              );
            },
          }}
        />
      ) : kycStatus === KYCStatus.REJECTED ? (
        <>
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
                    allowBack={hasPrincipal}
                  />
                );
              },
            }}
          />
          <Stack.Screen
            name={SELLER_NATIVE_APP_ROUTES.KYC_STEPS_SCREEN}
            component={KycStepsScreen}
            options={{
              headerShown: !ekycModal,
              header: ({ navigation }) => {
                return (
                  <OnboardingHeader
                    title={Strings.KYC_PROCESS}
                    navigation={navigation}
                    subHeader={firmName}
                    isKyc={true}
                    allowBack={hasPrincipal}
                  />
                );
              },
            }}
          />
        </>
      ) : (
        <Stack.Screen
          name={SELLER_NATIVE_APP_ROUTES.KYC_STEPS_SCREEN}
          component={KycStepsScreen}
          options={{
            headerShown: !ekycModal,
            header: ({ navigation }) => {
              return (
                <OnboardingHeader
                  title={Strings.KYC_PROCESS}
                  navigation={navigation}
                  subHeader={firmName}
                  isKyc={true}
                  allowBack={hasPrincipal}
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
