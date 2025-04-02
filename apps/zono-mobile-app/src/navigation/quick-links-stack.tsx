import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { QuickLinksStackParamList } from '@zonofi/zono-app';
import React from 'react';
import {
  FAQScreen,
  HelpScreen,
  HomeScreen,
  InvoiceScreen,
  LedgerScreen,
  OrdersScreen,
  ProductDetailsScreen,
  ProductsScreen,
  SchemeDetailsScreen,
  InvoiceDetailsScreen,
  FeedsScreen,
  SalesLeaderboardScreen,
  PaymentScreen,
  AttendanceScreen,
  CustomerCheckinListScreen,
  PaymentDetailsScreen,
  PrincipalHomeScreen,
  CustomerSelectionScreen,
} from '../screens';
import { Header, Strings, TopHeader, ZONOAPPROUTES } from '@zonofi/zono-app';

const Stack = createNativeStackNavigator<QuickLinksStackParamList>();
type QuickLinkStackProps = {};

export const QuickLinksStack: React.FC<QuickLinkStackProps> = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={ZONOAPPROUTES.INVOICE_SCREEN}
        component={InvoiceScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.INVOICE_DETAILS_SCREEN}
        component={InvoiceDetailsScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.HELP_SCREEN}
        component={HelpScreen}
        options={{
          header: (props) => (
            <Header
              title={Strings.HELP}
              onPress={() => {
                const nav = props.navigation;
                nav.canGoBack() && nav.goBack();
              }}
            />
          ),
        }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.LEDGER_SCREEN}
        component={LedgerScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.PRODUCT_DETAILS_SCREEN}
        component={ProductDetailsScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.SCHEME_DETAILS_SCREEN}
        component={SchemeDetailsScreen}
        options={{
          header: (props) => (
            <TopHeader
              headerText={Strings.SCHEME_DETAILS}
              onGoBack={() => {
                const nav = props.navigation;
                nav.canGoBack() && nav.goBack();
              }}
            />
          ),
        }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.FAQ_SCREEN}
        component={FAQScreen}
        options={{
          header: (props) => (
            <Header
              title={Strings.FAQ}
              onPress={() => {
                const nav = props.navigation;
                nav.canGoBack() && nav.goBack();
              }}
            />
          ),
        }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.PRODUCTS_SCREEN}
        component={ProductsScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.ORDERS_SCREEN}
        component={OrdersScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.HOME_SCREEN}
        component={HomeScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.SALES_LEADERBOARD_SCREEN}
        component={SalesLeaderboardScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.FEEDS_SCREEN}
        component={FeedsScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.PAYMENT_SCREEN}
        component={PaymentScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.ATTENDANCE_SCREEN}
        component={AttendanceScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.CUSTOMER_CHECKIN_LIST_SCREEN}
        component={CustomerCheckinListScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.PAYMENT_DETAILS_SCREEN}
        component={PaymentDetailsScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.PRINCIPAL_HOME_SCREEN}
        component={PrincipalHomeScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.CUSTOMERS_SELECTION_SCREEN}
        component={CustomerSelectionScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};
