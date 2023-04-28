import React from 'react';
import {
  CreateSchemesScreen,
  OrderScreen,
  OrderDetailsScreen,
  SchemesScreen,
  LedgerScreen,
  CfaScreen,
  ProductsScreen,
  PaymentDetailsScreen,
  DivisionScreen,
} from '../../screens';
import { SalesHeader } from '@zonofi/seller-components';
import { createStackNavigator } from '@react-navigation/stack';
import { getAllChannels, useAppSelector } from '@zonofi/seller-rtk-store';
const SalesSettings = createStackNavigator();
const Sales = createStackNavigator();

const SalesSettingsNavigator = () => {
    return (
      <SalesSettings.Navigator>
        <SalesSettings.Screen
          name="cfa"
          component={CfaScreen}
          initialParams={{ salesPage: true }}
          options={{ headerShown: false }}
        />
        <SalesSettings.Screen
          name="division"
          component={DivisionScreen}
          initialParams={{ salesPage: true }}
          options={{ headerShown: false }}
        />
      </SalesSettings.Navigator>
    );
  };
export const SalesNavigator = () => {
    const channels = useAppSelector(getAllChannels);
    const orderId = channels?.filter((el) => el?.appId === 'ORDAPP01');

  return (
    <Sales.Navigator>
      <Sales.Screen
        name="ledgers"
        component={LedgerScreen}
        initialParams={{
          salesPage: true,
        }}
        options={{
          header: () => <SalesHeader />,
        }}
      />
      <Sales.Screen
        name="ledgerDetails"
        component={PaymentDetailsScreen}
        initialParams={{
          salesPage: true,
        }}
        options={{
          header: () => <SalesHeader />,
        }}
      />
      <Sales.Screen
        name="orders"
        component={OrderScreen}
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
        component={OrderDetailsScreen}
        options={{
          header: () => <SalesHeader />,
        }}
      />
      <Sales.Screen
        name="products"
        component={ProductsScreen}
        initialParams={{
          salesPage: true,
        }}
        options={{
          header: () => <SalesHeader />,
        }}
      />
      <Sales.Screen
        name="schemes"
        component={SchemesScreen}
        initialParams={{
          salesPage: true,
        }}
        options={{
          header: () => <SalesHeader />,
        }}
      />
      <Sales.Screen
        name="createScheme"
        component={CreateSchemesScreen}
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
