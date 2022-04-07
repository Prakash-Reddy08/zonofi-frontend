import { createDrawerNavigator, DrawerContentComponentProps, DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import { LinearBackgroundWrapper, SVGS } from '@zonofi/design-system';
import { ROUTES } from '@zonofi/helpers';
import React from 'react';
import { View } from 'react-native';
import { heightPercentageToDP } from 'react-native-responsive-screen';

import { CashbackLedgerScreen, ChangeBankAccountScreen, UserProfileScreen, ZCoinLedgerScreen } from '../screens';
import { HomeStack } from './home-stack';
import { ProfileStackParamList } from './stack-param-list';

const Stack = createDrawerNavigator<ProfileStackParamList>();
type ProfileStackProps = {};

export const ProfileStack: React.FC<ProfileStackProps> = () => {
  return (
    <Stack.Navigator drawerContent={(props) => < CustomDrawer {...props}/>}>
      <Stack.Screen
        name={ROUTES.HOME_SCREEN}
        component={HomeStack}
      />
      <Stack.Screen
        name={ROUTES.ZCOIN_LEDGER_SCREEN}
        component={ZCoinLedgerScreen}
      />
      <Stack.Screen
        name={ROUTES.CASHBACK_LEDGER_SCREEN}
        component={CashbackLedgerScreen}
      />
      <Stack.Screen
        name={ROUTES.CHANGE_BANK_ACCOUNT_SCREEN}
        component={ChangeBankAccountScreen}
      />
      <Stack.Screen
        name={ROUTES.USER_PROFILE_SCREEN}
        component={UserProfileScreen}
      />
    </Stack.Navigator>
  );
};


const CustomDrawer:React.FC<DrawerContentComponentProps> = (props) => {
  return (
    <LinearBackgroundWrapper style={{flex: 1}}>
      <DrawerContentScrollView {...props}>
      <DrawerItemList {...props}/>
    </DrawerContentScrollView>
    <View style={{alignSelf: 'center'}}>
    <SVGS.UserReceivingZCoins height={heightPercentageToDP(27)}/>
    </View>
    
    </LinearBackgroundWrapper>
    
  )
}