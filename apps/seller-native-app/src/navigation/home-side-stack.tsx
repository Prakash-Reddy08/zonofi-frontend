import React from 'react';
import { SELLER_NATIVE_APP_ROUTES, Strings } from '@zonofi/zono-money-helpers';
import { FeedsScreen, PrincipalScreen, ZonoMoneyScreen } from '../screens';
import { HomeSideStackParamList } from './stack-param-list';
import { createSideBarNavigator } from 'react-native-sidebar-navigator';
import Icon from 'react-native-easy-icon';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { StyleSheet } from 'react-native';
import { colors, Z_SVGS } from '@zonofi/seller-design-system';
import _ from 'lodash';
import { useAppSelector } from '@zonofi/seller-utilities';
import { getSelectedPrincipal } from '@zonofi/seller-rtk-store';

const Stack = createSideBarNavigator<HomeSideStackParamList>();
type HomeSideStackProps = {};

export const HomeSideStack: React.FC<HomeSideStackProps> = () => {
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);
  const focusedStateWiseColors = (focused: boolean) => {
    return focused ? colors.mediumAquamarine.color : colors.white.color;
  };
  return (
    <Stack.Navigator
      sideBarItemStyle={styles.itemStyle}
      sideBarStyle={styles.barStyle}
      sideBarActiveTintColor={colors.mediumAquamarine.color}
      sideBarInactiveBackgroundColor={colors.outerSpace.color}
      sideBarActiveBackgroundColor={colors.richBlack.color}
      sideBarInactiveTintColor={colors.white.color}
    >
      {!_.isUndefined(selectedPrincipal) && <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.PRINCIPAL_SCREEN}
        component={PrincipalScreen}
        options={{
          title: Strings.PRINCIPAL,
          sideBarLabelStyle: styles.labelStyle,
          sideBarIcon: ({ focused }) => (
            <Icon
              name="piechart"
              type="antdesign"
              size={25}
              color={focusedStateWiseColors(focused)}
            />
          ),
        }}
      />}
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.ZONO_MONEY_SCREEN}
        component={ZonoMoneyScreen}
        options={{
          tabBarStyle: { display: 'none' },
          tabBarVisible: false,
          title: _.startCase(_.camelCase(Strings.ZONOMONEY)),
          sideBarIcon: ({ focused }) =>
            focused ? <Z_SVGS.ZonoMoneyIconActive /> : <Z_SVGS.ZonoMoneyIcon />,
          sideBarLabelStyle: styles.labelStyle,
        }}
      />
      {/* <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.FEEDS_SCREEN}
        component={FeedsScreen}
        options={{
          title: _.startCase(_.camelCase(Strings.ZONOMONEY)),
          sideBarIcon: ({ focused }) =>
            focused ? <Z_SVGS.ZonoMoneyIconActive /> : <Z_SVGS.ZonoMoneyIcon />,
          sideBarLabelStyle: styles.labelStyle,
        }}
      /> */}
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
