import React from 'react';
import {
  DrawerContentComponentProps,
  DrawerContentScrollView,
  DrawerItem,
  DrawerItemList,
} from '@react-navigation/drawer';
import { View, Text, StyleSheet } from 'react-native';
import { useDispatch } from 'react-redux';
import {
  colors,
  fontConfig,
  GradientText,
  LinearBackgroundWrapper,
  SVGS,
} from '@zonofi/zono-money-design-system';
import {
  logOut,
  resetCustomerInviteData,
  useGetZonoCoinsQuery,
} from '@zonofi/zono-money-store';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { Strings } from '@zonofi/zono-money-helpers';

/* eslint-disable-next-line */
export interface ProfileDrawerProps {}

export const ProfileDrawer: React.FC<DrawerContentComponentProps> = (props) => {
  const dispatch = useDispatch();
  const { data } = useGetZonoCoinsQuery();
  return (
    <LinearBackgroundWrapper style={styles.flex}>
      <View style={styles.container}>
        <Text style={styles.headerText}>{Strings.ZCOIN_BALANCE}</Text>
        <GradientText text={data?.coins.toString()} textStyle={styles.amount} />
      </View>
      <DrawerContentScrollView {...props}>
        <DrawerItemList {...props} />
        <DrawerItem
          onPress={() => {
            dispatch(resetCustomerInviteData());
            dispatch(logOut());
          }}
          activeBackgroundColor={colors.background.color}
          pressColor={colors.zonoWhite.opacity60}
          label={() => <Text style={styles.logOutText}>{Strings.LOG_OUT}</Text>}
          icon={() => <SVGS.LogOutIcon />}
          labelStyle={styles.drawerLabelStyle}
        />
      </DrawerContentScrollView>
      <View style={styles.svg}>
        <SVGS.UserReceivingZCoins height={hp(27)} />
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
  headerText: {
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    color: '#A6A4A4',
    fontSize: 13,
  },
  svg: { alignSelf: 'center' },
  logOutText: { color: colors.zonoWhite.color },
  amount: { fontSize: 30 },
  container: { paddingHorizontal: 20, paddingVertical: 30 },
  flex: { flex: 1 },
});
