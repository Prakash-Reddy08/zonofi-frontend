import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import _ from 'lodash';
import { CommerceOrderAppWebView } from '../../screens';
import { connect } from 'react-redux';
import { channelsOperations } from '@zonofi/seller-store';
import ProductsLayout from '../../screens/Sales/ProductsLayout';
import CustomersLayout from '../../screens/Sales/CustomersLayout';
const Sales = createStackNavigator();

const SalesNavigator = (props) => {
  const { orderId } = props;

  return (
    <Sales.Navigator
      initialRouteName={'salesCustomers'}
      screenOptions={{
        headerShown: false,
        title: 'Sales',
      }}
    >
      <Sales.Screen
        name="salesCustomers"
        component={CustomersLayout}
        initialParams={{}}
      />

      <Sales.Screen
        name="salesLedgers"
        component={CustomersLayout}
        initialParams={{}}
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
        name="salesInvoices"
        component={CustomersLayout}
        initialParams={{}}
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

      <Sales.Screen
        name="salesSchemes"
        component={CustomersLayout}
        initialParams={{}}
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
