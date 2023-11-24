import React from 'react';
import { BottomNavigationStackNavProps } from '../../navigation';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  FeedsModal,
  IconTextBox,
  LedgerInfoScroll,
  OrdersAndDashboardInfo,
  SVGS,
  Strings,
  ZONOAPPROUTES,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import {
  EntityType,
  getBottomTabBarHeight,
  getUserData,
  useAppSelector,
  useUpdateFCMTokenMutation,
} from '@zonofi/seller-rtk-store';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import messaging from '@react-native-firebase/messaging';

export const HomeScreen: React.FC<
  BottomNavigationStackNavProps<'PrincipalSideBarStack'>
> = ({ navigation, route }) => {
  const [updateToken] = useUpdateFCMTokenMutation();
  const user = useAppSelector(getUserData);
  const bottomTabBarHeight = useAppSelector(getBottomTabBarHeight);
  const bottomInsets = React.useMemo(
    () => bottomTabBarHeight,
    [bottomTabBarHeight]
  );
  const bottomSheetModalRef = React.useRef<BottomSheetModal>(null);
  const handlePresentModalPress = React.useCallback(() => {
    bottomSheetModalRef.current?.present();
  }, []);

  React.useLayoutEffect(() => {
    //@ts-ignore
    navigation.setParams({
      onPressFeeds: () => {
        handlePresentModalPress();
      },
    });
  }, [navigation]);

  const navigateToOrders = () => {
    navigation.navigate(ZONOAPPROUTES.ORDERS_SCREEN);
  };
  const navigateToReturns = () => {
    navigation.navigate(ZONOAPPROUTES.RETURNS_SCREEN);
  };
  const navigateToOrderDetails = (id: number) => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.ORDER_STACK, {
      screen: ZONOAPPROUTES.ORDER_DETAILS_SCREEN,
      params: { id: id },
    });
  };
  const navigateToReturnDetails = (id: number) => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.RETURNS_STACK, {
      screen: ZONOAPPROUTES.RETURN_DETAILS_SCREEN,
      params: { id: id },
    });
  };

  const tt = async () => {
    const token = await messaging().getToken();

    console.log(token, 'TOKEN');

    if (token && user.id) {
      updateToken({
        appName: 'SELLER',
        token: token,
        userId: user.id,
        devicePlatform: 'ANDROID',
      });
    }
  };

  React.useEffect(() => {
    tt();
  }, [user]);

  return (
    <LinearGradient
      colors={[
        colors['lightTheme'].primary,
        colors['lightTheme'].primaryOpacity80,
        colors['lightTheme'].tertiary,
      ]}
      locations={[0, 0.4, 1]}
      style={{ marginBottom: bottomInsets }}
    >
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={[globalStyles.mT12]}>
          <Text
            style={[
              globalStyles.poppinSemiBold14,
              { color: colors['lightTheme'].textTertiary },
              styles.scrollHeader,
            ]}
          >
            {Strings.LEDGER}
          </Text>
          <LedgerInfoScroll />
        </View>
        <View style={[globalStyles.mT12]}>
          <Text
            style={[
              globalStyles.poppinSemiBold14,
              { color: colors['lightTheme'].textTertiary },
              styles.scrollHeader,
            ]}
          >
            {Strings.QUICK_LINKS}
          </Text>
          <View
            style={[
              globalStyles.flex1,
              globalStyles.flexRowAlCenterJcSpaceEve,
              globalStyles.mL4,
              globalStyles.mR8,
            ]}
          >
            <IconTextBox
              Icon={<SVGS.ShoppingBag />}
              text={Strings.PRODUCTS}
              onPress={() => {
                navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
                  //@ts-ignore
                  screen: ZONOAPPROUTES.PRODUCTS_SCREEN,
                });
              }}
            />
            <IconTextBox
              Icon={<SVGS.LedgerBook />}
              text={Strings.LEDGER}
              onPress={() => {
                navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
                  // @ts-ignore
                  screen: ZONOAPPROUTES.LEDGER_SCREEN,
                });
              }}
            />
          </View>
        </View>
        <OrdersAndDashboardInfo
          navigateToOrders={navigateToOrders}
          navigateToOrderDetails={navigateToOrderDetails}
          navigateToReturns={navigateToReturns}
          navigateToReturnDetails={navigateToReturnDetails}
          navigateToInvoices={() => {}}
        />
        <FeedsModal
          ref={bottomSheetModalRef}
          entityTypes={[EntityType.Order, EntityType.Claim]}
        />
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  scrollHeader: {
    lineHeight: 24,
    marginLeft: 10,
    marginBottom: 8,
  },
});
