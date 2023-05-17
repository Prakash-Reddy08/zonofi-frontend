import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import {
  EmptyOrderScreen,
  LedgerScreen,
  OrderDetailsScreen,
  OrderScreen,
  PaymentDetailsScreen,
  ProductsScreen,
  SchemesScreen,
} from '../../screens';
import { PrincipalHeader } from '@zonofi/seller-components';
import { CommerceAppsWebView } from './commerce-app-web-view';
import {
  getAllChannels,
  getSelectedPrincipal,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { getConfigValue } from '@zonofi/shared';
import { View } from 'react-native';

const PrincipalStack = createStackNavigator();

export const PrincipalsNavigator = () => {
  const channels = useAppSelector(getAllChannels);
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);
  const newAppPrincipalIds: string[] = getConfigValue(
    'NEW_COMMERCE_APP_PIDs'
  )?.split(',');
  const orderId = channels?.filter((el) => el?.appId === 'ORDAPP01');
  const newOrderAppNeeded = !newAppPrincipalIds?.includes(
    selectedPrincipal?.principalWorkspaceId
  );
  return (
    <PrincipalStack.Navigator initialRouteName="ledger">
      {newOrderAppNeeded && (
        <>
          <PrincipalStack.Screen
            name="ledger"
            component={() => (
              <CommerceAppsWebView>
                <LedgerScreen />
              </CommerceAppsWebView>
            )}
            options={{
              header: () => <PrincipalHeader />,
            }}
          />
          <PrincipalStack.Screen
            name="ledgerDetails"
            component={() => (
              <CommerceAppsWebView>
                <PaymentDetailsScreen />
              </CommerceAppsWebView>
            )}
            options={{
              header: () => <PrincipalHeader />,
            }}
          />
          <PrincipalStack.Screen
            name="products"
            component={() => (
              <CommerceAppsWebView>
                <ProductsScreen />
              </CommerceAppsWebView>
            )}
            options={{
              header: () => <PrincipalHeader />,
            }}
          />
          <PrincipalStack.Screen
            name="orders"
            component={() => (
              <CommerceAppsWebView>
                <OrderScreen />
              </CommerceAppsWebView>
            )}
            options={{
              header: () => <PrincipalHeader />,
            }}
            initialParams={{
              appId: 'ORDAPP01',
              id: orderId[0]?.id,
            }}
          />
          <PrincipalStack.Screen
            name="schemes"
            component={() => (
              <CommerceAppsWebView>
                <SchemesScreen />
              </CommerceAppsWebView>
            )}
            options={{
              header: () => <PrincipalHeader />,
            }}
          />
        </>
      )}
      {!newOrderAppNeeded && (
        <>
          <PrincipalStack.Screen
            name="orderDetails"
            component={() => (
              <CommerceAppsWebView>
                <OrderDetailsScreen />
              </CommerceAppsWebView>
            )}
            options={{
              header: () => <PrincipalHeader />,
            }}
          />
          <PrincipalStack.Screen
            name="emptyOrder"
            component={() => (
              <CommerceAppsWebView>
                <EmptyOrderScreen />
              </CommerceAppsWebView>
            )}
            options={{
              header: () => <PrincipalHeader />,
            }}
          />
        </>
      )}
    </PrincipalStack.Navigator>
  );
};

export default PrincipalsNavigator;
