import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import {
  InvoiceListSearchScreen,
  InvoicePreviewScreen,
  InvoicesListScreen,
  PaymentAddQRScreen,
  PaymentFromInvoicesScreen,
  PaymentRequestScreen,
  UploadInvoiceScreen,
} from '../screens';
import { ZONOAPPROUTES } from '@zonofi/zono-app';
import { SellerActionStackParamList } from './stack-param-list';

const Stack = createNativeStackNavigator();

export const SellerActionStack: React.FC<SellerActionStackParamList> = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={ZONOAPPROUTES.UPLOAD_INVOICE_SCREEN}
        component={UploadInvoiceScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.PAYMENT_REQUEST_SCREEN}
        component={PaymentRequestScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.PAYMENT_ADD_QR_SCREEN}
        component={PaymentAddQRScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.PAYMENT_FROM_INVOICES_SCREEN}
        component={PaymentFromInvoicesScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.INVOICE_LIST_SCREEN}
        component={InvoicesListScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.INVOICE_PREVIEW_SCREEN}
        component={InvoicePreviewScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.INVOICE_LIST_SEARCH_SCREEN}
        component={InvoiceListSearchScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};
