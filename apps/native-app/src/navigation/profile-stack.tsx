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
        name = 'Home';
        break;
      case ROUTES.ZCOIN_LEDGER_SCREEN:
        name = 'Zcoin Ledger';
        break;
      case ROUTES.CASHBACK_LEDGER_SCREEN:
        name = 'Cashback Ledger';
        break;
      case ROUTES.CHANGE_BANK_ACCOUNT_SCREEN:
        name = 'Change bank account';
        break;
      case ROUTES.USER_PROFILE_SCREEN:
        name = 'Profile';
        break;
      default:
        break;
    }
    return name;
  };
  return (
    <Stack.Navigator
      screenOptions={{
       
        
        header: ({navigation}) => (
          <LinearGradient
          colors={['#000000','#21222B']}
        
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingHorizontal: 20,
              paddingVertical: 10,
              
            }}
          >
            <TouchableOpacity onPress={()=> {navigation.openDrawer()}} style={{ flexDirection: 'row', alignItems: 'center' }}>
              <SvgAsset SVGComponent={SVGS.UserIcon} height={28} width={28} />
              <Text style={[styles.fontStyle]}>Jenny</Text>
            </TouchableOpacity >
            <Text
              style={{
                fontFamily: fontConfig.default.circularStdBold.fontFamily,
                fontWeight: fontConfig.default.circularStdBold.fontWeight,
                fontSize: 13,
                color: colors.zonoWhite.color
              }}
            >
              {Strings.ZONOFI.toLocaleUpperCase()}
            </Text>
            {/*To be changed to zcoin logo*/}
            <TouchableOpacity style={{flexDirection: 'row',padding: 8,backgroundColor: colors.zCoinsBackground.color, borderRadius:8}}>
              
              <SVGS.WalletIcon height={15} width={15} />
              <Text style={styles.fontStyle}>
                {5000}
              </Text>
            </TouchableOpacity>
          </LinearGradient>
        ),
      }}
      drawerContent={(props) => <CustomDrawer {...props} />}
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
          drawerItemStyle: { marginVertical: 10 },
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
          drawerItemStyle: { marginVertical: 10 },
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
          drawerItemStyle: { marginVertical: 10 },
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
          drawerItemStyle: { marginVertical: 10 },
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
          drawerItemStyle: { marginVertical: 10 },
          drawerActiveBackgroundColor: colors.zonoWhite.opacity10,
        }}
      />
    </Stack.Navigator>
  );
};

const CustomDrawer: React.FC<DrawerContentComponentProps> = (props) => {
  const dispatch = useDispatch()
  return (
    <LinearBackgroundWrapper style={{ flex: 1 }}>
      <View style={{ paddingHorizontal: 20, paddingVertical: 30 }}>
        <Text
          style={{
            fontFamily: fontConfig.default.circularStdBold.fontFamily,
            fontWeight: fontConfig.default.circularStdBold.fontWeight,
            color: '#A6A4A4',
            fontSize: 13,
          }}
        >
          {'ZCOIN BALANCE'}
        </Text>
        <GradientText text="12,000" textStyle={{ fontSize: 30 }} />
      </View>
      <DrawerContentScrollView {...props}>
        <DrawerItemList {...props} />
        <DrawerItem
          onPress={() => {
          console.log('Lol')
          dispatch(logOut())
          }}
          // focused={true}
          activeBackgroundColor={'#21222B'}
          pressColor={colors.zonoWhite.opacity60}
          label={({}) => <Text style={{color: 'white'}}>Logout</Text>}
          icon={() => <SVGS.LogOutIcon />}
          labelStyle={styles.drawerLabelStyle}
          // {...props}
        />
      </DrawerContentScrollView>
      <View style={{ alignSelf: 'center' }}>
        <SVGS.UserReceivingZCoins height={heightPercentageToDP(27)} />
      </View>
    </LinearBackgroundWrapper>
  );
};

const styles = StyleSheet.create({
  drawerLabelStyle: {
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    color: colors.zonoWhite.color,
    fontSize: 16,
  },
  fontStyle: {
    fontSize: 14,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    color: colors.zonoWhite.color,
    alignSelf: 'center',
    paddingLeft: 10
  },
});
