import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { QuickLinksStackParamList } from './stack-param-list';
import React from 'react';
import {
  ChannelsScreen,
  HelpScreen,
  InvoiceScreen,
  LedgerScreen,
  ProductDetailsScreen,
  SchemeDetailsScreen,
  ZonoMoneyScreen,
  AccountScreen,
  PersonalDetailsScreen,
  FirmDetailsScreen,
  NotificationSettingScreen,
} from '../screens';
import { Header, Strings, ZONOAPPROUTES } from '@zonofi/zono-app';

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
          header: (props) => (
            <Header
              title={Strings.PRODUCT_DETAILS}
              onPress={() => {
                const nav = props.navigation;
                nav.canGoBack() && nav.goBack();
              }}
            />
          ),
        }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.SCHEME_DETAILS_SCREEN}
        component={SchemeDetailsScreen}
        options={{
          header: (props) => (
            <Header
              title={Strings.SCHEME_DETAILS}
              onPress={() => {
                const nav = props.navigation;
                nav.canGoBack() && nav.goBack();
              }}
            />
          ),
        }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.ACCOUNT_SCREEN}
        component={AccountScreen}
        options={{
          header: (props) => (
            <Header
              title={Strings.MY_ACC}
              onPress={() => {
                const nav = props.navigation;
                nav.canGoBack() && nav.goBack();
              }}
            />
          ),
        }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.PERSONAL_DETAILS_SCREEN}
        component={PersonalDetailsScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.FIRM_DETAILS_SCREEN}
        component={FirmDetailsScreen}
        options={{ headerShown: false }}
      />
       <Stack.Screen
        name={ZONOAPPROUTES.NOTIFICATION_SETTING_SCREEN}
        component={NotificationSettingScreen}
        options={{
          header: (props) => (
            <Header
              title={Strings.NOTIFICATION_SETTINGS}
              onPress={() => {
                const nav = props.navigation;
                nav.canGoBack() && nav.goBack();
              }}
            />
          ),
        }}
      />
    </Stack.Navigator>
  );
};
