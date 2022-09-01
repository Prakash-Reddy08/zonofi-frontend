import {RouteProp} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import {StackNavigationProp} from '@react-navigation/stack';
import LocationScreen from '../Layouts/Web/Location';
import FirmDetails from '../Layouts/Web/FirmDetails';
import CreateWorkspace from '../Layouts/Web/CreateWorkspace';
import WorkspaceSuccess from '../Layouts/Web/SuccessWorkspace';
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
      screenOptions={({route}) => {
        return {
          headerMode: 'screen',
          headerShown: false,
        };
      }}>
      <CreateWorkspaceStack.Screen name="Form" component={CreateWorkspace} />
      <CreateWorkspaceStack.Screen name="FirmDetails" component={FirmDetails} />
      <CreateWorkspaceStack.Screen name="Location" component={LocationScreen} />
      <CreateWorkspaceStack.Screen
        name="WorkspaceSuccess"
        component={WorkspaceSuccess}
      />
    </CreateWorkspaceStack.Navigator>
  );
};
