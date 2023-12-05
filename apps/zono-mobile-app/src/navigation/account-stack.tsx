import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AccountStackParamList } from './stack-param-list';
import React from 'react';
import {
  AboutScreen,
  AccountScreen,
  FirmDetailsScreen,
  NotificationSettingScreen,
  PersonalDetailsScreen,
  PrivacyPolicyScreen,
  TermsAndConditionsScreen,
} from '../screens';
import { Header, Strings, ZONOAPPROUTES, colors } from '@zonofi/zono-app';

const Stack = createNativeStackNavigator<AccountStackParamList>();
type AccountStackProps = {};

export const AccountStack: React.FC<AccountStackProps> = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={ZONOAPPROUTES.ACCOUNT_SCREEN}
        component={AccountScreen}
        options={{
          header: (props) => (
            <Header
              backgroundColor={colors['lightTheme'].white}
              textColor={colors['lightTheme'].charcoal}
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
      <Stack.Screen
        name={ZONOAPPROUTES.ABOUT_SCREEN}
        component={AboutScreen}
        options={{
          header: (props) => (
            <Header
              title={Strings.ABOUT}
              onPress={() => {
                const nav = props.navigation;
                nav.canGoBack() && nav.goBack();
              }}
            />
          ),
        }}
      />
      <Stack.Screen
        name={ZONOAPPROUTES.PRIVACY_POLICY_SCREEN}
        component={PrivacyPolicyScreen}
        options={{
          header: (props) => (
            <Header
              title={Strings.PRIVACY_POLICY}
              onPress={() => {
                const nav = props.navigation;
                nav.canGoBack() && nav.goBack();
              }}
            />
          ),
        }}
      />
       <Stack.Screen
        name={ZONOAPPROUTES.TERMS_AND_CONDITIONS_SCREEN}
        component={TermsAndConditionsScreen}
        options={{
          header: (props) => (
            <Header
              title={Strings.TERMS_AND_CONDITIONS}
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
