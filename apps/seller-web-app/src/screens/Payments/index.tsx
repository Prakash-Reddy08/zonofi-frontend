import InvoiceScreen from 'Features/Invoices';
import PaymentsScreen from 'Features/Payments/index';
import React from 'react';
import { Text, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Invoice from '../../../Features/EInvoices';

const PaymentsLayout = (props) => {
  return (
    <LinearGradient
      colors={['#21222b', '#000000']}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={{
        flex: 1,
      }}>
      <PaymentsScreen {...props} />
    </LinearGradient>
  );
};

export default PaymentsLayout;
