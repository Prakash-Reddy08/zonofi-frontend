import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import _ from 'lodash';
import { View, Text } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import EStyleSheet from 'react-native-extended-stylesheet';
import { CommerceOrderAppWebView, CustomersScreen} from '../../screens';
import { connect } from 'react-redux';
import { SalesHeader, SVGS } from '@zonofi/seller-components';
import {
  channelsOperations,
  ledgerOperations,
  linkedWorkspacesOperations,
  userOperations,
  workspacesOperations,
} from '@zonofi/seller-store';
import ProductsLayout from '../../screens/Sales/ProductsLayout';

const Sales = createStackNavigator();

const CustomerStack = createStackNavigator(); 

export function CustomerStackScreen() {
  return (
    <CustomerStack.Navigator
      initialRouteName="list"
      screenOptions={{
        headerShown: false,
        title: 'Customers',
      }}
    >
      <CustomerStack.Screen name="list" component={CustomersScreen} />
    </CustomerStack.Navigator>
  );
}

const SalesNavigator = (props) => {
  const { orderId, linkedWorkSpaces, workspaceData } = props;

  return (
    <Sales.Navigator
      initialRouteName={'commerceApp'}
      screenOptions={{
        headerShown: false,
        title: 'Sales',
      }}
    >
      {!_.isEmpty(linkedWorkSpaces) ||
        workspaceData?.id === '7d31d883-2c7d-4b36-9101-0d74293aa5e3' ? (
        <>
          <Sales.Screen
            name="commerceApp"
            component={CommerceOrderAppWebView}
            initialParams={{
              appId: 'ORDAPP01',
              id: orderId[0]?.id,
              salesPage: true
            }}

          />

          <Sales.Screen
            name="products"
            // component={OrdersAppWebView}
            component={ProductsLayout}
            initialParams={{
              appId: 'ORDAPP01',
              id: orderId[0]?.id,
              salesView:true
            }}
          />

          <Sales.Screen
            name="customers"
            component={CustomerStackScreen}
            initialParams={{
              appId: 'ORDAPP01',
              id: orderId[0]?.id,
              salesView:true
            }}
          />
        </>
      ) : (
        <Sales.Screen name="NoPrincipal" component={noState} />
      )}
    </Sales.Navigator>
  );
};

const noState = () => {
  return (
    <LinearGradient
      style={styles.linearGradientStyle}
      colors={['#21222B', '#000000']}
    >
      <View
        style={[
          styles.container,
          {
            height: '6.6%',
          },
        ]}
      >
        <SalesHeader disable={true} />
      </View>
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
    const orderId = channels?.filter((el) => el.appId === 'ORDAPP01');
    return {
      orderId,
      workspaceData,
      linkedWorkSpaces,
    };
  }
};

const mapDispatchToProps = {
  getLedgerPartyList: ledgerOperations.getLedgerPartyList,
};
export default connect(mapStateToProps, mapDispatchToProps)(SalesNavigator);
