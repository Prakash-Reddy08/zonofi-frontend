import React from 'react';
import { Text } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';

// Note: As per project convention, we should import from Layout here
// As of now directly referencing the Features folder intentionally
import CustomersList from '../Layouts/Web/CustomerList';
import InviteCustomers from '../Layouts/Web/InviteCustomers';
import SentTeamInviteList from '../Layouts/Web/SendTeamInviteList';
import AddTeamInvite from '../Layouts/Web/AddTeamInvite';
import AddCustomerGroups from '../Layouts/Web/AddCustomerGroups';
import FilterCustomerGroups from '../Features/CustomersList/FilterCustomerGroups';
import CustomerHelpSectionLayout from 'Layouts/Web/CustomerHelpSection';
import SelectHiearachyLayout from '../Layouts/Web/FilterAdd';

const CustomerInvitesScreen = createStackNavigator();

// Placeholder Component
const PlaceholderComponent = () => {
  return <Text> Invites Screen Component </Text>;
};

export const InvitesScreenNavigator = () => {
  return (
    <>
      <CustomerInvitesScreen.Navigator
        initialRouteName="customers"
        screenOptions={{
          headerShown: false,
        }}>
        <CustomerInvitesScreen.Screen
          name="customers"
          component={CustomersList}
        />
        <CustomerInvitesScreen.Screen
          name="addcustomers"
          component={InviteCustomers}
        />
        <CustomerInvitesScreen.Screen
          name="addcustomergroups"
          component={AddCustomerGroups}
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
        }}>
        <TeamInvitesScreen.Screen
          name="sentTeamInvitesList"
          component={SentTeamInviteList}
        />
        <TeamInvitesScreen.Screen name="addTeams" component={AddTeamInvite} />
      </TeamInvitesScreen.Navigator>
    </>
  );
};
