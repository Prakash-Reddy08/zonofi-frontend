import {RouteProp} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import {StackNavigationProp} from '@react-navigation/stack';
import React from 'react';
import OnBoarding from '../Layouts/Web/OnBoarding';
import CreateFirm from '../Layouts/Web/OnBoarding/CreateFirm';
import OTPForm from '../Layouts/Web/OnBoarding/OTPForm';
import SuccessScreen from '../Layouts/Web/OnBoarding/Success';
import TermsAndCondtions from '../Layouts/Web/TermsAndConditions';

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
      }}>
      <CreateOnBoardingStack.Screen name="OnBoarding" component={OnBoarding} />
      <CreateOnBoardingStack.Screen name="CreateFirm" component={CreateFirm} />
      <CreateOnBoardingStack.Screen name="OTPForm" component={OTPForm} />
      <CreateOnBoardingStack.Screen
        name="SuccessScreen"
        component={SuccessScreen}
      />
      <CreateOnBoardingStack.Screen
        name="TermsAndConditions"
        component={TermsAndCondtions}
      />
    </CreateOnBoardingStack.Navigator>
  );
};
