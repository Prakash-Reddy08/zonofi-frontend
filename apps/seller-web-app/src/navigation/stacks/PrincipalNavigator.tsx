import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import _ from 'lodash';
import { View, Text } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import EStyleSheet from 'react-native-extended-stylesheet';
import {
  ClaimsAppWebView,
  CommerceOrderAppWebView,
  CommerceSchemes,
  OrdersAppWebView,
  PrincipalSelectionLayout,
  CommerceEmptyOrderAppWebView,
  CommerceProducts,
  CommerceLedger,
} from '../../screens';
import {
  ChequeBookDetailsWeb,
  PrincipalHeader,
  SVGS,
} from '@zonofi/seller-components';
import { getConfigValue } from '@zonofi/shared';
import {
  getAllChannels,
  getLinkedWorkspaces,
  getSelectedPrincipal,
  getToken,
  getWorkspace,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useRoute } from '@react-navigation/native';

const Principal = createStackNavigator();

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


  const CommercePrincipalNavigator = React.lazy(
    async () => await import('commerce-web-app/PrincipalNavigator')
  );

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
          <Principal.Screen
            name="commerce"
            component={CommercePrincipalNavigator}
            initialParams={{
              salesPage: true,
            }}
            options={{
              headerShown: false,
            }}
          />
          {newOrderAppNeeded && (
            <Principal.Screen
              name="selectPrincipal"
              component={PrincipalSelectionLayout}
              options={{ headerShown: false }}
            />
          )}
          {/* <Principal.Screen
            name="ledger"
            component={CommerceLedger}
            options={{
              header: () => <PrincipalHeader />,
            }}
          />
          <Principal.Screen
            name="ledgerDetails"
            component={CommerceLedger}
            options={{
              header: () => <PrincipalHeader />,
            }}
          /> */}
          <Principal.Screen
            name="checkBook"
            component={ChequeBookDetailsWeb}
            initialParams={{
              principal: true,
            }}
            options={{
              header: () => <PrincipalHeader />,
            }}
          />
          {/* <Principal.Screen
            name="products"
            // component={ProductsLayout}
            component={CommerceProducts}
            options={{
              header: () => <PrincipalHeader />,
            }}
          /> */}
          {!newOrderAppNeeded && (
            <Principal.Screen
              name="order"
              component={OrdersAppWebView}
              initialParams={{
                appId: 'ORDAPP01',
                id: orderId[0]?.id,
              }}
              options={{
                header: () => <PrincipalHeader />,
              }}
            />
          )}
          {/* <Principal.Screen
              name="orderDetails"
              component={CommerceOrderAppWebView}
              options={{
                header: () => <PrincipalHeader />,
              }}
          /> */}
          <Principal.Screen
            name="claims"
            component={ClaimsAppWebView}
            initialParams={{
              appId: 'CLMAPP01',
              id: claimId[0]?.id,
            }}
            options={{
              header: () => <PrincipalHeader />,
            }}
          />
          {/* <Principal.Screen
            name="schemes"
            component={CommerceSchemes}
            options={{
              header: () => <PrincipalHeader />,
            }}
          />
          <Principal.Screen
            name="emptyOrder"
            component={CommerceEmptyOrderAppWebView}
            options={{
              header: () => <PrincipalHeader />,
            }}
          /> */}
        </>
      ) : (
        <Principal.Screen
          name="NoPrincipal"
          component={noState}
          options={{
            header: () => <PrincipalHeader disable={true} />,
          }}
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
