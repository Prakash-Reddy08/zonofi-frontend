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
} from '../../screens';
import SalesInvoiceLayout from '../../screens/Sales/SalesInvoicesLayout';
import { SalesHeader } from '@zonofi/seller-components';
import SalesSettingsNavigator from './SalesSettingsNavigator';
import { getAllChannels, useAppSelector } from '@zonofi/seller-rtk-store';

const Sales = createStackNavigator();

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
        name="customers"
        component={CustomersScreen}
        initialParams={{
          salesPage: true,
        }}
        options={{
          header: () => <SalesHeader />,
        }}
      />
      <Sales.Screen
        name="ledger"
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
      />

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
      <Sales.Screen
        name="settings"
        component={SalesSettingsNavigator}
        initialParams={{ salesPage: true }}
        options={{ headerShown: false }}
      />
    </Sales.Navigator>
  );
};

export default SalesNavigator;
