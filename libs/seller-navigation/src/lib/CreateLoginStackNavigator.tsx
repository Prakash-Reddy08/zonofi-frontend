import {RouteProp} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import {StackNavigationProp} from '@react-navigation/stack';
import TermsAndCondtions from '../Layouts/Web/TermsAndConditions';
import React from 'react';
import Login from '../Layouts/Web/Login';

export type CreateLoginParamList = {
  Login: undefined;
  TermsAndConditions: undefined;
};

type CreateLoginStackNavigationProp = StackNavigationProp<CreateLoginParamList>;
type CreateLoginStackRouteProp = RouteProp<CreateLoginParamList, 'Login'>;

type CreateLoginProps = {
  route: CreateLoginStackRouteProp;
  navigation: CreateLoginStackNavigationProp;
};

const CreateLoginStack = createStackNavigator<CreateLoginParamList>();
export const CreateLoginStackNavigator = ({
  navigation,
  route,
}: CreateLoginProps) => {
  console.log('CreateTermsAndConditionsProps', route);
  return (
    <CreateLoginStack.Navigator
      initialRouteName="Login"
      screenOptions={({route}) => {
        return {
          headerMode: 'screen',
          headerShown: false,
        };
      }}>
      <CreateLoginStack.Screen name="Login" component={Login} />
      <CreateLoginStack.Screen
        name="TermsAndConditions"
        component={TermsAndCondtions}
      />
    </CreateLoginStack.Navigator>
  );
};
