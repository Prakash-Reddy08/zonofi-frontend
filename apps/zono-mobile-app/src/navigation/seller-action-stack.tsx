import React from 'react';
import {
  AddProductScreen,
  CollectPaymentScreen,
  DispatchDetailsScreen,
  ListScreen,
  ListSearchScreen,
  OrderProcessScreen,
  PaymentRequestScreen,
  PendingInvoicesScreen,
  PreviewScreen,
  PriceListScreen,
  PriceListSearchScreen,
  ReviewInvoice,
  SendCampaignListScreen,
  SendDispatchNoteScreen,
  SendLedgerScreen,
  SendOrderReceiptScreen,
  SendPaymentReceiptScreen,
  UploadDispatchScreen,
  UploadInvoiceScreen,
} from '../screens';
import {
  ErrorBoundary,
  withAddProductProvider,
  ZONOAPPROUTES,
} from '@zonofi/zono-app';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SellerActionStackParamList } from '@zonofi/zono-app';

const Stack = createNativeStackNavigator<SellerActionStackParamList>();
type SellerActionStackProps = {};
export const SellerActionStack: React.FC<SellerActionStackProps> = () => {
  return (
    <ErrorBoundary>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen
          name={ZONOAPPROUTES.UPLOAD_INVOICE_SCREEN}
          component={UploadInvoiceScreen}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.PAYMENT_REQUEST_SCREEN}
          component={PaymentRequestScreen}
        />
        <Stack.Screen name={ZONOAPPROUTES.LIST_SCREEN} component={ListScreen} />
        <Stack.Screen
          name={ZONOAPPROUTES.PREVIEW_SCREEN}
          component={PreviewScreen}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.LIST_SEARCH_SCREEN}
          component={ListSearchScreen}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.ORDER_PROCESS_SCREEN}
          component={OrderProcessScreen}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.SEND_LEDGER_SCREEN}
          component={SendLedgerScreen}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.SEND_CAMPAIGN_LIST_SCREEN}
          component={SendCampaignListScreen}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.COLLECT_PAYMENT_SCREEN}
          component={CollectPaymentScreen}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.PRICE_LIST_SCREEN}
          component={PriceListScreen}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.PRICE_LIST_SEARCH_SCREEN}
          component={PriceListSearchScreen}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.ADD_PRODUCT_SCREEN}
          component={withAddProductProvider(AddProductScreen)}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.DISPATCH_DETAILS_SCREEN}
          component={DispatchDetailsScreen}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.UPLOAD_DISPATCH_SCREEN}
          component={UploadDispatchScreen}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.REVIEW_INVOICE}
          component={ReviewInvoice}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.PENDING_INVOICES_SCREEN}
          component={PendingInvoicesScreen}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.SEND_ORDER_RECEIPT_SCREEM}
          component={SendOrderReceiptScreen}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.SEND_DISPATCH_NOTE_SCREEN}
          component={SendDispatchNoteScreen}
        />
        <Stack.Screen
          name={ZONOAPPROUTES.SEND_PAYMENT_RECEIPT_SCREEN}
          component={SendPaymentReceiptScreen}
        />
      </Stack.Navigator>
    </ErrorBoundary>
  );
};
