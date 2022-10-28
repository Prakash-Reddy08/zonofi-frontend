import React from 'react';
import { SELLER_NATIVE_APP_ROUTES, Strings } from '@zonofi/zono-money-helpers';
import { PrincipalScreen, ZonoMoneyScreen } from '../screens';
import { HomeSideBarStackParamList } from './stack-param-list';
import { createSideBarNavigator } from 'react-native-sidebar-navigator';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { StyleSheet } from 'react-native';
import { colors, fontConfig } from '@zonofi/seller-design-system';
import _ from 'lodash';
import { useAppSelector } from '@zonofi/seller-utilities';
import { getSelectedPrincipal } from '@zonofi/seller-rtk-store';
import { Svgs } from '../assets/svgs';

const Stack = createSideBarNavigator<HomeSideBarStackParamList>();
type HomeSideBarStackProps = {};

export const HomeSideBarStack: React.FC<HomeSideBarStackProps> = () => {
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);
  return (
    <Stack.Navigator
      sideBarItemStyle={styles.itemStyle}
      sideBarStyle={styles.barStyle}
      sideBarActiveTintColor={colors.mediumAquamarine.color}
      sideBarInactiveBackgroundColor={colors.outerSpace.color}
      sideBarActiveBackgroundColor={colors.richBlack.color}
      sideBarInactiveTintColor={colors.white.color}
    >
      {!_.isUndefined(selectedPrincipal) && (
        <Stack.Screen
          name={SELLER_NATIVE_APP_ROUTES.PRINCIPAL_SCREEN}
          component={PrincipalScreen}
          options={{
            // title: Strings.PRINCIPAL,
            sideBarLabelStyle: styles.labelStyle,
            sideBarIcon: ({ focused }) =>
              focused ? <Svgs.BookmarkFocus /> : <Svgs.Bookmark />,
          }}
        />
      )}
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.ZONO_MONEY_SCREEN}
        component={ZonoMoneyScreen}
        options={{
          // title: Strings.DASHBOARD,
          tabBarStyle: { display: 'none' },
          tabBarVisible: false,
          sideBarIcon: ({ focused }) =>
            focused ? <Svgs.PieChartFocus /> : <Svgs.PieChart />,
          sideBarLabelStyle: styles.labelStyle,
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
    marginHorizontal: wp(1),
    paddingVertical: hp(2),
    paddingHorizontal: wp(3.5),
    borderRadius: 10,
  },
  barStyle: {
    backgroundColor: colors.darkGunmetal.secondary,
    paddingTop: hp(2.5),
  },
  labelStyle: {
    textAlign: 'center',
    fontSize: 12,
    ...fontConfig.default.regular,
    display: 'none',
  },
});
