import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import _ from 'lodash';
import { CommerceOrderAppWebView } from '../../screens';
import { connect } from 'react-redux';
import {
  channelsOperations,
} from '@zonofi/seller-store';
import ProductsLayout from '../../screens/Sales/ProductsLayout';
const Sales = createStackNavigator();

const SalesNavigator = (props) => {
  const { orderId } = props;

  return (
    <Sales.Navigator
      initialRouteName={'commerceApp'}
      screenOptions={{
        headerShown: false,
        title: 'Sales',
      }}
    >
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
          salesView: true,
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
