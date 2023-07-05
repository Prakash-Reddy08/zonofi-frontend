import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import _ from 'lodash';
import { View, Text } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import EStyleSheet from 'react-native-extended-stylesheet';
import {
  ClaimsAppWebView,
  OrdersAppWebView,
  PrincipalSelectionLayout,
  CommerceWebApp,
} from '../../screens';
import {
  ChequeBookDetailsWeb,
  PrincipalHeader,
  SVGS,
} from '@zonofi/seller-components';
import { getConfigValue } from '@zonofi/shared';
import {
  getAllChannels,
  getHeaderVisibleState,
  getLinkedWorkspaces,
  getSelectedPrincipal,
  getWorkspace,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

const Principal = createStackNavigator();
// const ProductsStack = createStackNavigator();

// function ProductsStackPrinicipalScreens() {
//   return (
//     <ProductsStack.Navigator
//       initialRouteName="list"
//       screenOptions={{
//         headerShown: false,
//         title: 'Product List',
//       }}
//     >
//       {/* here we need to pass the key in the props for status and
//       change the component to payment invoice */}
//       <ProductsStack.Screen name="list" component={CommerceWebApp} />
//     </ProductsStack.Navigator>
//   );
// }

// const OrdersStack = createStackNavigator();

// function OrdersStackCatalogScreens() {
//   return (
//     <OrdersStack.Navigator
//       initialRouteName="list"
//       screenOptions={{
//         headerShown: false,
//         title: 'Product List',
//       }}
//     >
//       {/* here we need to pass the key in the props for status and
//       change the component to payment invoice */}
//       <OrdersStack.Screen name="list" component={CommerceWebApp} />
//     </OrdersStack.Navigator>
//   );
// }

const PrincipalsNavigator = () => {
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);
  const newAppPrincipalIds: string[] = getConfigValue(
    'NEW_COMMERCE_APP_PIDs'
  )?.split(',');
  const newOrderAppNeeded = !newAppPrincipalIds?.includes(
    selectedPrincipal?.principalWorkspaceId
  );
  const workspaceData = useAppSelector(getWorkspace);
  const linkedWorkSpaces = useAppSelector(getLinkedWorkspaces);
  const channels = useAppSelector(getAllChannels);
  const claimId = channels?.filter((el) => el?.appId === 'CLMAPP01');
  const orderId = channels?.filter((el) => el?.appId === 'ORDAPP01');
  const headerState = useAppSelector(getHeaderVisibleState);

  return (
    <Principal.Navigator
      initialRouteName={newOrderAppNeeded ? 'selectPrincipal' : 'ledger'}
      screenOptions={{
        title: 'Principal',
      }}
    >
      {!_.isEmpty(linkedWorkSpaces) ||
      workspaceData?.id === '7d31d883-2c7d-4b36-9101-0d74293aa5e3' ? (
        <>
          {newOrderAppNeeded && (
            <Principal.Screen
              name="selectPrincipal"
              component={PrincipalSelectionLayout}
              options={{ headerShown: false }}
              initialParams={{}}
            />
          )}
          <Principal.Screen
            name="ledger"
            component={CommerceWebApp}
            options={{
              header: () => <PrincipalHeader />,
            }}
            initialParams={{}}
          />
          <Principal.Screen
            name="checkBook"
            component={ChequeBookDetailsWeb}
            initialParams={{}}
            options={{
              header: () => <PrincipalHeader />,
            }}
          />
          <Principal.Screen
            name="products"
            component={CommerceWebApp}
            options={{
              header: () => <PrincipalHeader />,
            }}
            initialParams={{}}
          />
          <Principal.Screen
            name="order"
            component={OrdersAppWebView}
            initialParams={{
              appId: 'ORDAPP01',
            }}
            options={{
              headerShown: headerState,
              header: () => <PrincipalHeader />,
            }}
          />
          <Principal.Screen
            name="orders"
            component={CommerceWebApp}
            initialParams={{
              appId: 'ORDAPP01',
            }}
            options={{
              headerShown: headerState,
              header: () => <PrincipalHeader />,
              }}
            />
            <Principal.Screen
              name="orderDetails"
              component={CommerceWebApp}
              options={{
                headerShown: false,

            }}
          />
          <Principal.Screen
            name="productsMapping"
            component={CommerceWebApp}
            initialParams={{
              appId: 'ORDAPP01',
            }}
            options={{ headerShown: headerState }}
          />
          <Principal.Screen
            name="searchAndAdd"
            component={CommerceWebApp}
            initialParams={{
              appId: 'ORDAPP01',
            }}
            options={{ headerShown: headerState }}
          />
          <Principal.Screen
            name="claims"
            component={ClaimsAppWebView}
            initialParams={{
              appId: 'CLMAPP01',
            }}
            options={{
              header: () => <PrincipalHeader />,
            }}
          />
          <Principal.Screen
            name="schemes"
            component={CommerceWebApp}
            options={{
              header: () => <PrincipalHeader />,
            }}
            initialParams={{}}
          />
          <Principal.Screen
            name="emptyOrder"
            component={CommerceWebApp}
            options={{
              header: () => <PrincipalHeader />,
            }}
            initialParams={{}}
          />
        </>
      ) : (
        <Principal.Screen
          name="NoPrincipal"
          component={noState}
          options={{
            header: () => <PrincipalHeader disable={true} />,
          }}
          initialParams={{}}
        />
      )}
    </Principal.Navigator>
  );
};

const noState = () => {
  return (
    <LinearGradient
      style={styles.linearGradientStyle}
      colors={['#21222B', '#000000']}
    >
      <View
        style={{
          display: 'flex',
          width: '100%',
          height: '75%',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <img src={SVGS.NoPrincipalData} height={161} width={168}></img>
        <View
          style={{
            marginTop: '2%',
            alignItems: 'center',
          }}
        >
          <Text
            style={{
              color: 'white',
            }}
          >
            You don't have the principal suppliers connected through Zono supply
            chain network.
          </Text>
          <Text
            style={[
              styles.text,
              {
                fontWeight: '600',
                paddingTop: 10,
                color: 'white',
              },
            ]}
          >
            Contact your suppliers to bring them on board
          </Text>
        </View>
      </View>
    </LinearGradient>
  );
};

const styles = EStyleSheet.create({
  linearGradientStyle: {
    width: '100%',
    overflow: 'hidden',
    height: '100%',
  },
  container: {
    display: 'flex',
    width: '100%',
    height: '75%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: 'white',
    fontFamily: 'Fira Sans,Regular',
    fontSize: 14,
  },
});

export default PrincipalsNavigator;
