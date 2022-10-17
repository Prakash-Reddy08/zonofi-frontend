import { RouteProp } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StackNavigationProp } from '@react-navigation/stack';
import React from 'react';
import {
  OnBoardingLayout,
  CreateFirmLayout,
  OTPFormLayout,
  SuccessScreen,
  TermsAndConditionsLayout,
} from '../../screens';

export type CreateOnBoardingParamList = {
  OnBoarding: undefined;
  CreateFirm: undefined;
  OTPForm: undefined;
  SuccessScreen: undefined;
  TermsAndConditions: undefined;
};

type CreateOnBoardingStackNavigationProp =
  StackNavigationProp<CreateOnBoardingParamList>;
type CreateOnBoardingStackRouteProp = RouteProp<
  CreateOnBoardingParamList,
  'OnBoarding'
>;

type CreateOnBoardingProps = {
  route: CreateOnBoardingStackRouteProp;
  navigation: CreateOnBoardingStackNavigationProp;
};

const CreateOnBoardingStack = createStackNavigator<CreateOnBoardingParamList>();
export const CreateOnBoardingStackNavigator = ({
  route,
}: CreateOnBoardingProps) => {
  console.log('createOnboard', route);
  return (
    <CreateOnBoardingStack.Navigator
      initialRouteName="OnBoarding"
      screenOptions={({}) => {
        return {
          headerMode: 'screen',
          headerShown: false,
        };
      }}
    >
      <CreateOnBoardingStack.Screen
        name="OnBoarding"
        component={OnBoardingLayout}
      />
      <CreateOnBoardingStack.Screen
        name="CreateFirm"
        component={CreateFirmLayout}
      />
      <CreateOnBoardingStack.Screen name="OTPForm" component={OTPFormLayout} />
      <CreateOnBoardingStack.Screen
        name="SuccessScreen"
        component={SuccessScreen}
      />
      <CreateOnBoardingStack.Screen
        name="TermsAndConditions"
        component={TermsAndConditionsLayout}
      />
    </CreateOnBoardingStack.Navigator>
  );
};
