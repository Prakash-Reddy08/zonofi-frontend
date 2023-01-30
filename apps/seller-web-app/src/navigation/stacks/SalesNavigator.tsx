import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import _ from 'lodash';
import { CommerceLedger, CommerceOrderAppWebView } from '../../screens';
import { connect } from 'react-redux';
import { channelsOperations } from '@zonofi/seller-store';
import ProductsLayout from '../../screens/Sales/ProductsLayout';
import SalesInvoiceLayout from '../../screens/Sales/SalesInvoicesLayout';
import { InvoiceDetailsLayout } from '../../screens';
const Sales = createStackNavigator();
const SalesInovicesStack = createStackNavigator();

const SalesNavigator = (props) => {
  const { orderId } = props;

  function SalesInvoicesStackScreen() {
    return (
      <SalesInovicesStack.Navigator
        initialRouteName="all"
        screenOptions={{
          headerShown: false,
          title: 'Sales Invoices',
        }}
      >
        {/* here we need to pass the key in the props for status and
        change the component to payment invoice */}
        <SalesInovicesStack.Screen
          name="all"
          component={SalesInvoiceLayout}
          initialParams={{
            salesView: true,
          }}
        />
        <SalesInovicesStack.Screen
          name="overDue"
          component={SalesInvoiceLayout}
          initialParams={{
            salesView: true,
          }}
        />
        <SalesInovicesStack.Screen
          name="unPaid"
          component={SalesInvoiceLayout}
          initialParams={{
            salesView: true,
          }}
        />
        <SalesInovicesStack.Screen
          name="paid"
          component={SalesInvoiceLayout}
          initialParams={{
            salesView: true,
          }}
        />
        <SalesInovicesStack.Screen
          name="details"
          component={InvoiceDetailsLayout}
          initialParams={{
            salesView: true,
          }}
        />
      </SalesInovicesStack.Navigator>
    );
  }

  return (
    <Sales.Navigator
      screenOptions={{
        headerShown: false,
        title: 'Sales',
      }}
    >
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
          salesView: true,
        }}
      />

      <Sales.Screen name="salesInvoices" component={SalesInvoicesStackScreen} />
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
