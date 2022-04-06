import { createDrawerNavigator } from '@react-navigation/drawer';
import { ROUTES } from '@zonofi/helpers';
import React from 'react';
import {
  PaymentLoadingScreen,
  PaymentSuccessScreen,
  SplashScreen,
  VendorDetailScreen,
  VendorHomeScreen,
  InvoiceScreen,
  VendorPaymentDetailsScreen,
  VendorPaymentScreen,
  ChangeBankAccountScreen,
  ZcoinLedgerScreen,
  CashbackLedgerScreen,
  ProfileScreen,
} from '../screens';
import { OtpScreen, LoginScreen } from '../screens';
import { HomeStack } from './home-stack';
import { ProfileStackParamList } from './stack-param-list';

const DrawerStack = createDrawerNavigator<ProfileStackParamList>();
type ProfileStackProps = {};

export const ProfileStack: React.FC<ProfileStackProps> = () => {
  return (
    <DrawerStack.Navigator>
        <DrawerStack.Screen
        name={ROUTES.HOMESTACK}
        component={HomeStack}
      />
      <DrawerStack.Screen
        name={ROUTES.ZCOIN_LEDGER_SCREEN}
        component={ZcoinLedgerScreen}
      />
      <DrawerStack.Screen
        name={ROUTES.CASHBACK_LEDGER_SCREEN}
        component={CashbackLedgerScreen}
      />

      <DrawerStack.Screen
        name={ROUTES.CHANGE_BANK_ACCOUNT_SCREEN}
        component={ChangeBankAccountScreen}
      />
      <DrawerStack.Screen
        name={ROUTES.PROFILE_SCREEN}
        component={ProfileScreen}
      />
    </DrawerStack.Navigator>
  );
};
