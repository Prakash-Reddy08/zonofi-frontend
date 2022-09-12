import { createStackNavigator } from '@react-navigation/stack';
import {
  ChequeBookPartyListLayout,
  CustomerListLayout,
  LedgerPartyListLayout,
  PaymentsStartLayout,
  ThreadsLayout,
} from '../../screens';

const LedgerTab = createStackNavigator();

const ThreadTab = createStackNavigator();

const PaymentsTab = createStackNavigator();

const CustomersTab = createStackNavigator();

export const ThreadTabNavigator = () => {
  return (
    <>
      <ThreadTab.Navigator
        initialRouteName="threads"
        screenOptions={{
          headerShown: false,
        }}
      >
        <ThreadTab.Screen name="threads" component={ThreadsLayout} />
      </ThreadTab.Navigator>
    </>
  );
};
export const LedgerTabNavigator = () => {
  return (
    <>
      <LedgerTab.Navigator
        initialRouteName="ledger"
        screenOptions={{
          headerShown: false,
        }}
      >
        <LedgerTab.Screen name="ledger" component={LedgerPartyListLayout} />
        <LedgerTab.Screen
          name="ChequeBookPartyList"
          component={ChequeBookPartyListLayout}
        />
      </LedgerTab.Navigator>
    </>
  );
};
export const PaymentsTabNavigator = () => {
  return (
    <>
      <PaymentsTab.Navigator
        initialRouteName="payments"
        screenOptions={{
          headerShown: false,
        }}
      >
        <PaymentsTab.Screen name="payments" component={PaymentsStartLayout} />
      </PaymentsTab.Navigator>
    </>
  );
};
export const CustomersTabNavigator = () => {
  return (
    <>
      <CustomersTab.Navigator
        initialRouteName="customers"
        screenOptions={{
          headerShown: false,
        }}
      >
        <CustomersTab.Screen
          name="customers"
          component={CustomerListLayout}
          options={{
            headerShown: false,
          }}
        />
      </CustomersTab.Navigator>
    </>
  );
};
