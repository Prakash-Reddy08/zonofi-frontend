import {
  createDrawerNavigator,
  DrawerContentComponentProps,
  DrawerContentScrollView,
  DrawerItem,
  DrawerItemList,
} from '@react-navigation/drawer';
import {
  colors,
  fontConfig,
  GradientText,
  Header,
  LinearBackgroundWrapper,
  SvgAsset,
  SVGS,
} from '@zonofi/design-system';
import { ROUTES, Strings } from '@zonofi/helpers';
import { ProfileDrawer, ProfileHeader } from '@zonofi/profile-stack';
import { logOut } from '@zonofi/store';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { heightPercentageToDP } from 'react-native-responsive-screen';
import { useDispatch } from 'react-redux';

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
  const routesToLabelNames = (routes: string) => {
    let name;
    switch (routes) {
      case ROUTES.HOME_SCREEN:
        name = Strings.HOME;
        break;
      case ROUTES.ZCOIN_LEDGER_SCREEN:
        name = Strings.ZCOIN_LEDGER;
        break;
      case ROUTES.CASHBACK_LEDGER_SCREEN:
        name = Strings.CASHBACK_LEDGER;
        break;
      case ROUTES.CHANGE_BANK_ACCOUNT_SCREEN:
        name = Strings.CHANGE_BANK_ACCOUNT;
        break;
      case ROUTES.USER_PROFILE_SCREEN:
        name = Strings.PROFILE;
        break;
      default:
        break;
    }
    return name;
  };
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
          drawerLabel: routesToLabelNames(ROUTES.HOME_SCREEN),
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
          drawerLabel: routesToLabelNames(ROUTES.ZCOIN_LEDGER_SCREEN),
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
          drawerLabel: routesToLabelNames(ROUTES.CASHBACK_LEDGER_SCREEN),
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
          drawerLabel: routesToLabelNames(ROUTES.CHANGE_BANK_ACCOUNT_SCREEN),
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
          drawerLabel: routesToLabelNames(ROUTES.USER_PROFILE_SCREEN),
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
    marginVertical: 10
  }
});
