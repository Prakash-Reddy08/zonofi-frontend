import React from 'react';
import { CartStackNavProps } from '../../navigation';
import {
  CartsScreenHeader,
  ManualOrderView,
  Route,
  SceneMap,
  Strings,
  Toast,
  TabView,
  CartScreenOrderView,
  ZONOAPPROUTES,
  colors,
  globalStyles,
  CartScreenModalGroup,
  CartScreenModalGroupRefObject,
  ImportSourceEnum,
  AppName,
} from '@zonofi/zono-app';
import {
  POLineData,
  getSelectedPrincipalAccount,
  getTabsCurrentIndex,
  store,
  useLazyListCartQuery,
} from '@zonofi/seller-rtk-store';
import { useFocusEffect } from '@react-navigation/native';
import Config from 'react-native-ultimate-config';
import _ from 'lodash';
import {
  SafeAreaView,
  useSafeAreaFrame,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import {
  StatusBar,
  Text,
  TouchableOpacity,
  View,
  Animated as RNAnimated,
  StyleSheet,
} from 'react-native';
import Icon from 'react-native-easy-icon';
import { BlurView } from '@react-native-community/blur';
import UltimateConfig from 'react-native-ultimate-config';
import { getDefaultHeaderHeight } from '@react-navigation/elements';

const SAFE_MARGINS = 24;
const AnimatedBlurView = RNAnimated.createAnimatedComponent(BlurView);
export const CartScreen: React.FC<CartStackNavProps<'CartScreen'>> = ({
  navigation,
  route,
}) => {
  const [fetchCart] = useLazyListCartQuery();
  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());
  const frame = useSafeAreaFrame();
  const insets = useSafeAreaInsets();

  const headerHeight =
    getDefaultHeaderHeight(frame, false, insets.top) + insets.top;

  const headerTransparentOnScroll = new RNAnimated.Value(0);

  const getCartList = () => {
    if (
      !_.isNull(selectedPrincipal?.inviteId) &&
      !_.isEmpty(selectedPrincipal?.inviteId)
    ) {
      fetchCart({
        workspaceId: selectedPrincipal?.principalWorkspaceId,
        body: {
          customerId: selectedPrincipal?.inviteId,
          includeActiveOrders: true,
          includeSummary: true,
        },
      });
    }
  };
  const cartScreenModalGroupRef =
    React.useRef<CartScreenModalGroupRefObject>(null);
  const currentTabConfig = getTabsCurrentIndex(store.getState());

  const currentTabIndex = currentTabConfig[ZONOAPPROUTES.CART_SCREEN];
  useFocusEffect(
    React.useCallback(() => {
      if (currentTabIndex === 0) {
        cartScreenModalGroupRef?.current?.showOrderDetailsCheckOutModal();
      }
    }, [currentTabIndex])
  );

  const onNavigationToPoDetails = (id: string) => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.CART_STACK, {
      screen: ZONOAPPROUTES.PO_DETAILS_SCREEN,
      params: { id: id },
    });
  };

  const belowTabBarComponent = () => {
    const onPress = () => {
      cartScreenModalGroupRef?.current?.showSearchModal();
    };
    return <CartsScreenHeader onPressSearch={onPress} />;
  };

  const onDeletePress = (data: POLineData[]) => {
    cartScreenModalGroupRef?.current?.onDeletePress(data);
  };

  const FirstRoute = () => (
    <ManualOrderView
      onDeletePress={onDeletePress}
      headerTransparentOnScroll={headerTransparentOnScroll}
      paddingTop={globalStyles.pT120.paddingTop}
    />
  );

  const SecondRoute = () => (
    <CartScreenOrderView
      getCartList={getCartList}
      onPressNavigation={onNavigationToPoDetails}
      importSource={ImportSourceEnum.UPLOAD}
      headerTransparentOnScroll={headerTransparentOnScroll}
    />
  );

  const ThirdRoute = () => (
    <CartScreenOrderView
      getCartList={getCartList}
      onPressNavigation={onNavigationToPoDetails}
      importSource={
        UltimateConfig.APP === AppName.PHARMCONNECT
          ? ImportSourceEnum.EMAIL
          : ImportSourceEnum.WHATSAPP
      }
      headerTransparentOnScroll={headerTransparentOnScroll}
    />
  );

  const renderScene = SceneMap({
    first: FirstRoute,
    second: SecondRoute,
    third: ThirdRoute,
  });

  const sceneList: Route[] = [
    { key: 'first', title: Strings.MANUAL_ORDER },
    { key: 'second', title: Strings.UPLOAD_ORDER },
    {
      key: 'third',
      title:
        UltimateConfig.APP === AppName.PHARMCONNECT
          ? Strings.EMAIL_ORDER
          : Strings.WHATSAPP_ORDER,
    },
  ];

  return (
    <React.Fragment>
      <TabView
        currScreenName={ZONOAPPROUTES.CART_SCREEN}
        SceneList={sceneList}
        renderScene={renderScene}
        tabBarConfig={{
          height: 32,
          safeMargins: 70,
          showHeader: true,
          tabsTextColor:
            colors['lightTheme'].screenTabHeaderColors.tabsTextColor,
          tabSliderTextColor:
            colors['lightTheme'].screenTabHeaderColors.tabSliderTextColor,
          tabViewBackgroundColor:
            colors['lightTheme'].screenTabHeaderColors.tabViewBackgroundColor,
          tabSliderBackgroundColor:
            colors['lightTheme'].screenTabHeaderColors.tabSliderBackgroundColor,
          tabContainerStyle: [globalStyles.mV12],
          tabViewTextColor:
            colors['lightTheme'].screenTabHeaderColors.tabViewTextColor,
          showBack: true,
          ...(UltimateConfig.APP === AppName.PHARMCONNECT
            ? { belowTabBarComponent }
            : {}),
        }}
        headerProps={{
          headerText: Strings.CART,
          showNavigator: true,
        }}
        bottomInsets={route?.params?.bottomInsets}
        headerTransparentOnScroll={headerTransparentOnScroll}
      />

      <CartScreenModalGroup
        ref={cartScreenModalGroupRef}
        navigation={navigation}
      />
      <Toast position={{ top: 120 }} />
    </React.Fragment>
  );
};
