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
  PartyLedgerDetails,
  PrincipalSelectionLayout,
  CommerceEmptyOrderAppWebView,
  CommerceCreateScheme,
  CommerceProducts,
  CommerceLedger,
} from '../../screens';
import { connect } from 'react-redux';
import {
  ChequeBookDetailsWeb,
  PrincipalHeader,
  SVGS,
} from '@zonofi/seller-components';
import {
  channelsOperations,
  getSelectedPrincipal,
  ledgerOperations,
  linkedWorkspacesOperations,
  useAppSelector,
  userOperations,
  workspacesOperations,
} from '@zonofi/seller-store';
import { envConfig } from '@zonofi/seller-helpers';
import ProductsLayout from '../../screens/Sales/ProductsLayout';
import { GradientView } from '@zonofi/shared';
import Icon from 'react-native-easy-icon';

const Principal = createStackNavigator();

const PrincipalsNavigator = (props) => {
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);

  const newAppPrincipalIds: string[] = envConfig
    .getConfigValue('NEW_COMMERCE_APP_PIDs')
    ?.split(',');

  const { claimId, orderId, linkedWorkSpaces, workspaceData } = props;
  const newOrderAppNeeded = !newAppPrincipalIds?.includes(
    selectedPrincipal?.principalWorkspaceId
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
          {newOrderAppNeeded && (
            <Principal.Screen
              name="selectPrincipal"
              component={PrincipalSelectionLayout}
              options={{ headerShown: false }}
            />
          )}
          <Principal.Screen
            name="ledger"
            component={CommerceLedger}
            options={{
              header: () => <PrincipalHeader />,
            }}
          />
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
          <Principal.Screen
            name="products"
            // component={ProductsLayout}
            component={CommerceProducts}
            options={{
              header: () => <PrincipalHeader />,
            }}
          />
          {!newOrderAppNeeded ? (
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
          ) : (
            <Principal.Screen
              name="orders"
              component={CommerceOrderAppWebView}
              initialParams={{
                appId: 'ORDAPP01',
                id: orderId[0]?.id,
              }}
              options={{
                header: () => <PrincipalHeader />,
              }}
            />
          )}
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
          <Principal.Screen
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
          />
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
      <Principal.Screen
        name="NotFoundPrincipal"
        component={() => (
          <GradientView
            style={{ alignItems: 'center', justifyContent: 'center' }}
          >
            <View style={{ alignItems: 'center', justifyContent: 'center' }}>
              <Icon
                name="shield-lock"
                type="material-community"
                color="white"
                size={120}
              />
              <Text
                style={{
                  fontFamily: 'Fira Sans',
                  fontSize: 22,
                  fontWeight: 'bold',
                  color: 'white',
                  marginTop: 60,
                }}
              >
                Sorry, you don't have permission to access this resource.
              </Text>
            </View>
          </GradientView>
        )}
        options={{
          header: () => <PrincipalHeader />,
          title: 'Access Denied',
        }}
      />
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
// @ts-ignore
const mapStateToProps = () => {
  const user = userOperations.getUser();
  const workspaceData = workspacesOperations.getWorkspaceById(user.workspaceId);
  const channels = channelsOperations.getAllChannels();
  const linkedWorkSpaces = linkedWorkspacesOperations
    //@ts-ignore
    ?.getAllLinkedWorkspaces()
    //@ts-ignore
    ?.filter((item) => {
      if (item?.clientWorkspaceId === workspaceData?.id) {
        return item;
      }
    });
  if (channels) {
    const claimId = channels?.filter((el) => el?.appId === 'CLMAPP01');
    const orderId = channels?.filter((el) => el?.appId === 'ORDAPP01');
    return {
      claimId,
      orderId,
      workspaceData,
      linkedWorkSpaces,
    };
  }
};

const mapDispatchToProps = {
  getLedgerPartyList: ledgerOperations.getLedgerPartyList,
};
export default connect(
  mapStateToProps,
  mapDispatchToProps
)(PrincipalsNavigator);
