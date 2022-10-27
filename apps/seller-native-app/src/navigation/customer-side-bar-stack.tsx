import { colors } from '@zonofi/seller-design-system';
import React from 'react';
import { createSideBarNavigator } from 'react-native-sidebar-navigator';
import { CustomerSideBarStackParamList } from './stack-param-list';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { StyleSheet } from 'react-native';
import {
  AllCustomersScreen,
  OutstandingScreen,
  OverdueScreen,
} from '../screens';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';
import { Strings } from '@zonofi/seller-utilities';
import { Svgs } from '../assets/svgs';

const Stack = createSideBarNavigator<CustomerSideBarStackParamList>();
type CustomerSideBarStackProps = {};

export const CustomerSideBarStack: React.FC<CustomerSideBarStackProps> = () => {
  return (
    <Stack.Navigator
      sideBarItemStyle={styles.itemStyle}
      sideBarStyle={styles.barStyle}
      sideBarActiveTintColor={colors.mediumAquamarine.color}
      sideBarInactiveBackgroundColor={colors.outerSpace.color}
      sideBarActiveBackgroundColor={colors.richBlack.color}
      sideBarInactiveTintColor={colors.white.color}
    >
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.OUTSTANDING_SCREEN}
        component={OutstandingScreen}
        options={{
          title: Strings.OUTSTANDING,
          sideBarLabelStyle: styles.labelStyle,
          sideBarIcon: ({ focused }) =>
            focused ? <Svgs.BarChartFocus /> : <Svgs.BarChart />,
        }}
      />
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.OVERDUE_SCREEN}
        component={OverdueScreen}
        options={{
          title: Strings.OVERDUE,
          sideBarLabelStyle: styles.labelStyle,
          sideBarIcon: ({ focused }) =>
            focused ? <Svgs.ClockFocus /> : <Svgs.Clock />,
        }}
      />
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.ALL_CUSTOMERS_SCREEN}
        component={AllCustomersScreen}
        options={{
          title: Strings.ALL,
          sideBarLabelStyle: styles.labelStyle,
          sideBarIcon: ({ focused }) =>
            focused ? <Svgs.GroupFocus /> : <Svgs.Group />,
        }}
      />
    </Stack.Navigator>
  );
};

const styles = StyleSheet.create({
  itemStyle: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: hp(0.7),
    marginHorizontal: wp(1.2),
    paddingVertical: hp(1.2),
    paddingHorizontal: wp(1),
    borderRadius: 10,
  },
  barStyle: {
    backgroundColor: colors.darkGunmetal.secondary,
    paddingTop: hp(2.5),
  },
  labelStyle: {
    textAlign: 'center',
    fontSize: 12,
    fontFamily: 'FiraSans-Regular',
  },
});
