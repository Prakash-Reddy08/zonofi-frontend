import {
  createDrawerNavigator,
} from '@react-navigation/drawer';
import {
  colors,
  fontConfig,
  SVGS,
} from '@zonofi/design-system';
import { ROUTES, Strings } from '@zonofi/helpers';
import { ProfileDrawer, ProfileHeader } from '@zonofi/profile-stack';
import React from 'react';
import { StyleSheet } from 'react-native';

import {
  CashbackLedgerScreen,
  ChangeBankAccountScreen,
  UserProfileScreen,
  ZCoinLedgerScreen,
} from '../screens';
import { HomeStack } from './home-stack';
import { ProfileStackParamList } from './stack-param-list';

const Stack = createDrawerNavigator<ProfileStackParamList>();
type ProfileStackProps = {};

export const ProfileStack: React.FC<ProfileStackProps> = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        header: ({ navigation }) => <ProfileHeader navigation={navigation} />,
      }}
      drawerContent={(props) => <ProfileDrawer {...props} />}
    >
      <Stack.Screen
        name={ROUTES.HOME_SCREEN}
        component={HomeStack}
        options={{
          drawerIcon: () => {
            return <SVGS.WalletIcon />;
          },
          drawerLabel: Strings.HOME,
          drawerLabelStyle: styles.drawerLabelStyle,
          drawerItemStyle: styles.drawerItemStyle,
          drawerActiveBackgroundColor: colors.zonoWhite.opacity10,
        }}
      />
      <Stack.Screen
        name={ROUTES.ZCOIN_LEDGER_SCREEN}
        component={ZCoinLedgerScreen}
        options={{
          drawerIcon: () => {
            return <SVGS.WalletIcon />;
          },
          drawerLabel: Strings.ZCOIN_LEDGER,
          drawerLabelStyle: styles.drawerLabelStyle,
          drawerItemStyle: styles.drawerItemStyle,
          drawerActiveBackgroundColor: colors.zonoWhite.opacity10,
        }}
      />
      <Stack.Screen
        name={ROUTES.CASHBACK_LEDGER_SCREEN}
        component={CashbackLedgerScreen}
        options={{
          drawerIcon: () => {
            return <SVGS.WalletIcon />;
          },
          drawerLabel: Strings.CASHBACK_LEDGER,
          drawerLabelStyle: styles.drawerLabelStyle,
          drawerItemStyle: styles.drawerItemStyle,
          drawerActiveBackgroundColor: colors.zonoWhite.opacity10,
        }}
      />
      <Stack.Screen
        name={ROUTES.CHANGE_BANK_ACCOUNT_SCREEN}
        component={ChangeBankAccountScreen}
        options={{
          drawerIcon: () => {
            return <SVGS.BankAccountIcon />;
          },
          drawerLabel: Strings.CHANGE_BANK_ACCOUNT,
          drawerLabelStyle: styles.drawerLabelStyle,
          drawerItemStyle: styles.drawerItemStyle,
          drawerActiveBackgroundColor: colors.zonoWhite.opacity10,
        }}
      />
      <Stack.Screen
        name={ROUTES.USER_PROFILE_SCREEN}
        component={UserProfileScreen}
        options={{
          drawerIcon: () => {
            return <SVGS.UserProfileIcon />;
          },
          drawerLabel: Strings.PROFILE,
          drawerLabelStyle: styles.drawerLabelStyle,
          drawerItemStyle: styles.drawerItemStyle,
          drawerActiveBackgroundColor: colors.zonoWhite.opacity10,
        }}
      />
    </Stack.Navigator>
  );
};

const styles = StyleSheet.create({
  drawerLabelStyle: {
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    color: colors.zonoWhite.color,
    fontSize: 16,
  },
  drawerItemStyle: {
    marginVertical: 10,
  },
});
