import React from 'react';
import { Text } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';
// Note: As per project convention, we should import from Layout here
// As of now directly referencing the Features folder intentionally
import {
  CustomerListLayout,
  InviteCustomerListLayout,
  SentTeamInviteListLayout,
  AddTeamInviteLayout,
  AddTeamGroupsLayout,
  CustomerHelpSectionLayout,
  SelectHiearachyLayout,
} from '../../screens';
import { FilterCustomerGroups } from '@zonofi/seller-components';

const CustomerInvitesScreen = createStackNavigator();

export const InvitesScreenNavigator = () => {
  return (
    <>
      <CustomerInvitesScreen.Navigator
        initialRouteName="customers"
        screenOptions={{
          headerShown: false,
        }}
      >
        <CustomerInvitesScreen.Screen
          name="customers"
          component={CustomerListLayout}
        />
        <CustomerInvitesScreen.Screen
          name="addcustomers"
          component={InviteCustomerListLayout}
        />
        <CustomerInvitesScreen.Screen
          name="addcustomergroups"
          component={AddTeamGroupsLayout}
        />
        <CustomerInvitesScreen.Screen
          name="filtercustomergroups"
          component={FilterCustomerGroups}
        />
        <CustomerInvitesScreen.Screen
          name="selectionhiearachy"
          component={SelectHiearachyLayout}
        />

        <CustomerInvitesScreen.Screen
          name="helpCustomer"
          component={CustomerHelpSectionLayout}
        />
      </CustomerInvitesScreen.Navigator>
    </>
  );
};

const TeamInvitesScreen = createStackNavigator();

export const TeamInvitesScreenNavigator = () => {
  return (
    <>
      <TeamInvitesScreen.Navigator
        initialRouteName="sentTeamInvitesList"
        screenOptions={{
          headerShown: false,
        }}
      >
        <TeamInvitesScreen.Screen
          name="sentTeamInvitesList"
          component={SentTeamInviteListLayout}
        />
        <TeamInvitesScreen.Screen
          name="addTeams"
          component={AddTeamInviteLayout}
        />
      </TeamInvitesScreen.Navigator>
    </>
  );
};
