import { RouteProp } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StackNavigationProp } from '@react-navigation/stack';
import {
  LocationLayout,
  FirmDetailsLayout,
  CreateWorkspaceLayout,
  SuccessWorkspaceLayout,
} from '../../screens';

import React from 'react';

export type CreateWorkspaceStackParamList = {
  Form: undefined;
  FirmDetails: undefined;
  Location: undefined;
  WorkspaceSuccess: undefined;
};

type CreateWorkspaceStackNavigationProp =
  StackNavigationProp<CreateWorkspaceStackParamList>;
type CreateWorkspaceStackRouteProp = RouteProp<
  CreateWorkspaceStackParamList,
  'Form'
>;

type CreateWorkspaceProps = {
  route: CreateWorkspaceStackRouteProp;
  navigation: CreateWorkspaceStackNavigationProp;
};

const CreateWorkspaceStack =
  createStackNavigator<CreateWorkspaceStackParamList>();
export const CreateWorkspaceStackNavigator = ({
  navigation,
  route,
}: CreateWorkspaceProps) => {
  return (
    <CreateWorkspaceStack.Navigator
      initialRouteName="Form"
      screenOptions={({ route }) => {
        return {
          headerMode: 'screen',
          headerShown: false,
        };
      }}
    >
      <CreateWorkspaceStack.Screen
        name="Form"
        component={CreateWorkspaceLayout}
      />
      <CreateWorkspaceStack.Screen
        name="FirmDetails"
        component={FirmDetailsLayout}
      />
      <CreateWorkspaceStack.Screen name="Location" component={LocationLayout} />
      <CreateWorkspaceStack.Screen
        name="WorkspaceSuccess"
        component={SuccessWorkspaceLayout}
      />
    </CreateWorkspaceStack.Navigator>
  );
};
