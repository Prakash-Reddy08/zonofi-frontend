import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { QuickLinksStackParamList } from './stack-param-list';
import React from 'react';
import {
  ChannelsScreen,
  FAQScreen,
  HelpScreen,
  HomeScreen,
  InvoiceScreen,
  LedgerScreen,
  OrdersScreen,
  ProductDetailsScreen,
  ProductsScreen,
  ReturnsScreen,
  LedgerDetailsScreen,
  SchemeDetailsScreen,
  ZonoMoneyScreen,
  InvoiceDetailsScreen,
  SellerCustomerDetailScreen,
  CustomerSelectionScreen,
  CustomerFirmDetailsScreen,
  FeedsScreen,
  SalesLeaderboardScreen,
} from '../screens';
import {
  AppName,
  Header,
  Strings,
  TopHeader,
  ZONOAPPROUTES,
} from '@zonofi/zono-app';
import UltimateConfig from 'react-native-ultimate-config';

const Stack = createNativeStackNavigator<QuickLinksStackParamList>();
type QuickLinkStackProps = {};

export const QuickLinksStack: React.FC<QuickLinkStackProps> = () => {
  const isZonoDigital = UltimateConfig.APP === AppName.ZONO_DIGITAL;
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
        name={ZONOAPPROUTES.LEDGER_DETAILS_SCREEN}
        component={LedgerDetailsScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.CHANNELS_SCREEN}
        component={ChannelsScreen}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.ZONO_MONEY_SCREEN}
        component={ZonoMoneyScreen}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.PRODUCT_DETAILS_SCREEN}
        component={ProductDetailsScreen}
        options={{
          headerShown: false,
        }}
        // options={{
        //   header: (props) => (
        //     <Header
        //       title={Strings.PRODUCT_DETAILS}
        //       onPress={() => {
        //         const nav = props.navigation;
        //         nav.canGoBack() && nav.goBack();
        //       }}
        //     />
        //   ),
        // }}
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
      {isZonoDigital && (
        <Stack.Screen
          name={ZONOAPPROUTES.PRODUCTS_SCREEN}
          component={ProductsScreen}
          options={{ headerShown: false }}
        />
      )}
      {isZonoDigital && (
        <Stack.Screen
          name={ZONOAPPROUTES.RETURNS_SCREEN}
          component={ReturnsScreen}
          options={{ headerShown: false }}
        />
      )}
      <Stack.Screen
        name={ZONOAPPROUTES.ORDERS_SCREEN}
        component={OrdersScreen}
        options={{ headerShown: false }}
      />
      {isZonoDigital && (
        <Stack.Screen
          name={ZONOAPPROUTES.HOME_SCREEN}
          component={HomeScreen}
          options={{ headerShown: false }}
        />
      )}
      <Stack.Screen
        name={ZONOAPPROUTES.SELLER_CUSTOMER_SCREEN}
        component={SellerCustomerDetailScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.CUSTOMER_FIRM_DETAILS_SCREEN}
        component={CustomerFirmDetailsScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.CUSTOMERS_SELECTION_SCREEN}
        component={CustomerSelectionScreen}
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
    </Stack.Navigator>
  );
};
