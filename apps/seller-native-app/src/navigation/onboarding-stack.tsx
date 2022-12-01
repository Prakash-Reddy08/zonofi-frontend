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
  FirmCreationScreen,
  FirmLocationScreen,
  GetStartedScreen,
  InviteSuccessScreen,
  KycStepsScreen,
  TeamInviteScreen,
  UserCreationScreen,
  WorkspaceSuccessScreen,
  FindIfscScreen,
  KycSubmissionScreen,
  PrincipalInviteScreen,
  PrincipalInviteAcceptScreen,
} from '../screens';
import { OnboardingStackParamList } from './stack-param-list';

const Stack = createNativeStackNavigator<OnboardingStackParamList>();
type OnboardingStackProps = {};

export const OnboardingStack: React.FC<OnboardingStackProps> = () => {
  const hasPrincipalInvite = !_.isEmpty(useAppSelector(getPrincipalInvite));
  const hasTeamInvite = !_.isEmpty(useAppSelector(getTeamInvites));
  const workspaceDetails = useAppSelector(getWorkspace);
  const firmName = workspaceDetails
    ? workspaceDetails?.businessDetails?.companyName
    : useAppSelector(getFirmName);
  const kycStatus = useAppSelector(getKycStatus);

  return (
    <Stack.Navigator>
      {hasTeamInvite && (
        <Stack.Screen
          name={SELLER_NATIVE_APP_ROUTES.TEAM_INVITE_SCREEN}
          component={TeamInviteScreen}
          options={{ headerShown: false }}
        />
      )}
      {hasPrincipalInvite ? (
        <Stack.Screen
          name={SELLER_NATIVE_APP_ROUTES.PRINCIPAL_INVITE_SCREEN}
          component={PrincipalInviteScreen}
          options={{ headerShown: false }}
        />
      ) : (
        <Stack.Screen
          name={SELLER_NATIVE_APP_ROUTES.GET_STARTED_SCREEN}
          component={GetStartedScreen}
          options={{ headerShown: false }}
        />
      )}
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.USER_CREATION_SCREEN}
        component={UserCreationScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.FIRM_CREATION_SCREEN}
        component={FirmCreationScreen}
        options={{
          header: ({ navigation }) => {
            return (
              <OnboardingHeader
                title={Strings.CREATE_FIRM}
                navigation={navigation}
              />
            );
          },
        }}
      />
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.FIRM_LOCATION_SCREEN}
        component={FirmLocationScreen}
        options={{
          header: ({ navigation }) => {
            return (
              <OnboardingHeader
                title={Strings.FIRM_LOCATION}
                navigation={navigation}
              />
            );
          },
        }}
      />
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.WORKSPACE_SUCCESS_SCREEN}
        component={WorkspaceSuccessScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.INVITE_SUCCESS_SCREEN}
        component={InviteSuccessScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.PRINCIPAL_INVITE_ACCEPT_SCREEN}
        component={PrincipalInviteAcceptScreen}
        options={{ headerShown: false }}
      />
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
