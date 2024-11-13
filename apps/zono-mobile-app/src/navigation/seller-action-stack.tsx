import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  AddProductProvider,
  ZONOAPPROUTES,
} from '@zonofi/zono-app';
import React from 'react';
import {
  AddProductScreen,
  CategorySelectionScreen,
  CollectPaymentScreen,
  CreateNewCampaignScreen,
  CustomerCFAsPreviewScreen,
  ListScreen,
  ListSearchScreen,
  OrderProcessScreen,
  PaymentAddQRScreen,
  PaymentConfirmationScreen,
  PaymentFromInvoicesScreen,
  PaymentRequestScreen,
  PreviewScreen,
  PriceListScreen,
  PriceListSearchScreen,
  SendCampaignScreen,
  SendLedgerScreen,
  UploadInvoiceScreen,
} from '../screens';
import { SellerActionStackParamList } from './stack-param-list';

const Stack = createNativeStackNavigator<SellerActionStackParamList>();
type SellerActionStackProps = {};
export const SellerActionStack: React.FC<SellerActionStackProps> = () => {
  return (
    <AddProductProvider>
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
          name={ZONOAPPROUTES.LIST_SCREEN}
          component={ListScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.PREVIEW_SCREEN}
          component={PreviewScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.LIST_SEARCH_SCREEN}
          component={ListSearchScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.ORDER_PROCESS_SCREEN}
          component={OrderProcessScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.SEND_LEDGER_SCREEN}
          component={SendLedgerScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name={ZONOAPPROUTES.SEND_CAMPAIGN_LIST_SCREEN}
          component={SendCampaignScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.CREATE_NEW_CAMPAIGN__SCREEN}
          component={CreateNewCampaignScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.COLLECT_PAYMENT_SCREEN}
          component={CollectPaymentScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.PAYMENT_CONFIRMATION_SCREEN}
          component={PaymentConfirmationScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.PRICE_LIST_SCREEN}
          component={PriceListScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.PRICE_LIST_SEARCH_SCREEN}
          component={PriceListSearchScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.ADD_PRODUCT_SCREEN}
          component={AddProductScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.CUSTOMER_CFA_PREVIEW_SCREEN}
          component={CustomerCFAsPreviewScreen}
          options={{ headerShown: false }}
        />
      </Stack.Navigator>
    </AddProductProvider>
  );
};
