import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import _ from 'lodash';
import {
  CommerceCreateScheme,
  CommerceLedger,
  CommerceOrderAppWebView,
  CommerceSchemes,
  CustomersScreen,
} from '../../screens';
import { connect } from 'react-redux';
import { channelsOperations } from '@zonofi/seller-store';
import ProductsLayout from '../../screens/Sales/ProductsLayout';
import { SalesHeader } from '@zonofi/seller-components';

const Sales = createStackNavigator();

const SalesNavigator = (props) => {
  const { orderId } = props;
  return (
    <Sales.Navigator
      screenOptions={{
        title: 'Sales',
        header: () => <SalesHeader />,
      }}
    >
      <Sales.Screen
        name="customers"
        component={CustomersScreen}
        initialParams={{
          salesPage: true,
        }}
      />
      <Sales.Screen
        name="ledger"
        component={CommerceLedger}
        initialParams={{
          salesPage: true,
        }}
      />
      <Sales.Screen
        name="commerceApp"
        component={CommerceOrderAppWebView}
        initialParams={{
          appId: 'ORDAPP01',
          id: orderId[0]?.id,
          salesPage: true,
        }}
      />
      <Sales.Screen
        name="products"
        component={ProductsLayout}
        initialParams={{
          appId: 'ORDAPP01',
          id: orderId[0]?.id,
          salesPage: true,
        }}
      />
      <Sales.Screen
        name="schemes"
        component={CommerceSchemes}
        initialParams={{
          salesPage: true,
        }}
      />
      <Sales.Screen
        name="createScheme"
        component={CommerceCreateScheme}
        initialParams={{
          salesPage: true,
        }}
      />
    </Sales.Navigator>
  );
};

const mapStateToProps = () => {
  const channels = channelsOperations.getAllChannels();
  const orderId = channels?.filter((el) => el?.appId === 'ORDAPP01');
  return {
    orderId,
  };
};

export default connect(mapStateToProps, null)(SalesNavigator);
