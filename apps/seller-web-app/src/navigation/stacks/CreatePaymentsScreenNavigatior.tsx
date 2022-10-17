import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

// Note: As per project convention, we should import from Layout here
// As of now directly referencing the Features folder intentionally
import { PaymentStatus } from '@zonofi/seller-components';
import { PaymentsLayout } from '../../screens';

const PaymentsScreen = createStackNavigator();
const PaymentsFiltersStack = createStackNavigator();

function PaymentsFilterStack() {
  return (
    <PaymentsFiltersStack.Navigator
      initialRouteName={'all'}
      screenOptions={{
        headerShown: false,
      }}
    >
      {/* here we need to pass the key in the props for status and 
      change the component to payment invoice */}
      <PaymentsFiltersStack.Screen
        name={PaymentStatus.SuccessFull}
        component={PaymentsLayout}
      />
      <PaymentsFiltersStack.Screen
        name={PaymentStatus.UnSucessFull}
        component={PaymentsLayout}
      />
      <PaymentsFiltersStack.Screen
        name={PaymentStatus.Pending}
        component={PaymentsLayout}
      />
    </PaymentsFiltersStack.Navigator>
  );
}

export const PaymentsModuleNavigator = () => {
  return (
    <>
      <PaymentsScreen.Navigator
        initialRouteName="payments"
        // initialRouteName='invoices'
        screenOptions={{
          headerShown: false,
        }}
      >
        <PaymentsScreen.Screen name="filters" component={PaymentsFilterStack} />
      </PaymentsScreen.Navigator>
    </>
  );
};
