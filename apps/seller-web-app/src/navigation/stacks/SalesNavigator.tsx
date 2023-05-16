import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import _ from 'lodash';
import {
  CommerceCreateScheme,
  CommerceLedger,
  CommerceOrderAppWebView,
  CommerceSchemes,
  CustomersScreen,
  CommerceProducts,
  CustomerProfileLayout,
  CustomerLedgerLayout,
  CustomerInvoiceLayout,
  CustomerTransactionLayout,
  CustomerAccountLayout,
} from '../../screens';
import SalesInvoiceLayout from '../../screens/Sales/SalesInvoicesLayout';
import { SalesHeader } from '@zonofi/seller-components';
import SalesSettingsNavigator from './SalesSettingsNavigator';
import { getAllChannels, useAppSelector } from '@zonofi/seller-rtk-store';

const CommerceSalesNavigator = React.lazy(
  async () => await import('commerce-web-app/SalesNavigator')
);

const InovicesStack = createStackNavigator();
const Sales = createStackNavigator();

const CustomerStackScreen = () => {
  return (
    <InovicesStack.Navigator
      initialRouteName="list"
      screenOptions={{
        headerShown: true,
        title: 'Customers',
      }}
    >
      <InovicesStack.Screen
        name="list"
        options={{
          header: () => <SalesHeader />,
        }}
        component={CustomersScreen}
      />
      <InovicesStack.Screen
        name="profile"
        options={{
          headerShown: false,
        }}
        component={CustomerProfileLayout}
      />
      <InovicesStack.Screen
        name="ledger"
        options={{
          headerShown: false,
        }}
        component={CustomerLedgerLayout}
      />
      <InovicesStack.Screen
        name="invoice"
        options={{
          headerShown: false,
        }}
        component={CustomerInvoiceLayout}
      />
      <InovicesStack.Screen
        name="transaction"
        options={{
          headerShown: false,
        }}
        component={CustomerTransactionLayout}
      />
      <InovicesStack.Screen
        name="accountDetails"
        options={{
          headerShown: false,
        }}
        component={CustomerAccountLayout}
      />
    </InovicesStack.Navigator>
  );
};

const SalesNavigator = () => {
  const channels = useAppSelector(getAllChannels);
  const orderId = channels?.filter((el) => el?.appId === 'ORDAPP01');
  return (
    <Sales.Navigator
      screenOptions={{
        title: 'Sales',
      }}
    >
      <Sales.Screen
        name="commerce"
        component={CommerceSalesNavigator}
        initialParams={{
          salesPage: true,
        }}
        options={{
          headerShown: false,
        }}
      />
      <Sales.Screen
        name="customers"
        component={CustomerStackScreen}
        initialParams={{
          salesPage: true,
        }}
        options={{
          headerShown: false,
        }}
      />
      {/* <Sales.Screen
        name="ledgers"
        component={CommerceLedger}
        initialParams={{
          salesPage: true,
        }}
        options={{
          header: () => <SalesHeader />,
        }}
      />
      <Sales.Screen
        name="ledgerDetails"
        component={CommerceLedger}
        initialParams={{
          salesPage: true,
        }}
        options={{
          header: () => <SalesHeader />,
        }}
      />
      <Sales.Screen
        name="orders"
        component={CommerceOrderAppWebView}
        initialParams={{
          appId: 'ORDAPP01',
          id: orderId[0]?.id,
          salesPage: true,
        }}
        options={{
          header: () => <SalesHeader />,
        }}
      />
      <Sales.Screen 
        name="orderDetails"
        component={CommerceOrderAppWebView}
        options={{
          header: () => <SalesHeader />,
        }}
      />
      <Sales.Screen
        name="products"
        component={CommerceProducts}
        initialParams={{
          salesPage: true,
        }}
        options={{
          header: () => <SalesHeader />,
        }}
      />
      <Sales.Screen
        name="schemes"
        component={CommerceSchemes}
        initialParams={{
          salesPage: true,
        }}
        options={{
          header: () => <SalesHeader />,
        }}
      />
      <Sales.Screen
        name="createScheme"
        component={CommerceCreateScheme}
        initialParams={{
          salesPage: true,
        }}
        options={{
          header: () => <SalesHeader />,
        }}
      /> */}

      <Sales.Screen
        name="invoices"
        component={SalesInvoiceLayout}
        initialParams={{
          salesPage: true,
        }}
        options={{
          header: () => <SalesHeader />,
        }}
      />

      {/* <Sales.Screen
        name="settings"
        component={SalesSettingsNavigator}
        initialParams={{ salesPage: true }}
        options={{ headerShown: false }}
      /> */}
    </Sales.Navigator>
  );
};

export default SalesNavigator;
