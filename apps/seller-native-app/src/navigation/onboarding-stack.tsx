import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { OnboardingHeader } from '@zonofi/seller-onboarding-stack';
import {
  getFirmName,
  getPrincipalInvite,
  getTeamInvites,
  getUserData,
  getWorkspace,
} from '@zonofi/seller-rtk-store';
import { useAppSelector } from '@zonofi/seller-utilities';
import { Strings } from '@zonofi/shared';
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
} from '../screens';
import { OnboardingStackParamList } from './stack-param-list';

const Stack = createNativeStackNavigator<OnboardingStackParamList>();
type OnboardingStackProps = {};

export const OnboardingStack: React.FC<OnboardingStackProps> = () => {
  const hasPrincipalInvite = !_.isEmpty(useAppSelector(getPrincipalInvite));
  const hasTeamInvite = !_.isEmpty(useAppSelector(getTeamInvites));
  const userDetails = useAppSelector(getUserData)?.firstName;
  const workspaceDetails = useAppSelector(getWorkspace);
  const workspaceId = workspaceDetails.id;
  const firmName = workspaceDetails
    ? workspaceDetails?.businessDetails?.companyName
    : useAppSelector(getFirmName);

  return (
    <Stack.Navigator>
      {!workspaceId && hasTeamInvite && (
        <Stack.Screen
          name={SELLER_NATIVE_APP_ROUTES.TEAM_INVITE_SCREEN}
          component={TeamInviteScreen}
          options={{ headerShown: false }}
        />
      )}
      {!workspaceId && hasPrincipalInvite && (
        <Stack.Screen
          name={SELLER_NATIVE_APP_ROUTES.PRINCIPAL_INVITE_SCREEN}
          component={PrincipalInviteScreen}
          options={{ headerShown: false }}
        />
      )}
      {!workspaceId && (
        <Stack.Screen
          name={SELLER_NATIVE_APP_ROUTES.GET_STARTED_SCREEN}
          component={GetStartedScreen}
          options={{ headerShown: false }}
        />
      )}
      {!workspaceId && !userDetails && (
        <Stack.Screen
          name={SELLER_NATIVE_APP_ROUTES.USER_CREATION_SCREEN}
          component={UserCreationScreen}
          options={{ headerShown: false }}
        />
      )}
      {!workspaceId && (
        <>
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
        </>
      )}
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
    </Stack.Navigator>
  );
};
