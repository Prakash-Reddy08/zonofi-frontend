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
  dispatch,
  getSelectedPrincipalAccount,
  getTabsCurrentIndex,
  hideToast,
  store,
  useLazyListCartQuery,
} from '@zonofi/seller-rtk-store';
import { useFocusEffect } from '@react-navigation/native';
import _ from 'lodash';
import { Animated as RNAnimated } from 'react-native';
import UltimateConfig from 'react-native-ultimate-config';

export const CartScreen: React.FC<CartStackNavProps<'CartScreen'>> = ({
  navigation,
  route,
}) => {
  const [fetchCart] = useLazyListCartQuery();
  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());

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
      paddingTop={globalStyles.pT120.paddingTop}
      onInfoModalOpenPress={(item) => {
        cartScreenModalGroupRef?.current?.showOrderLineDetailModal(item);
      }}
    />
  );

  const SecondRoute = () => (
    <CartScreenOrderView
      getCartList={getCartList}
      onPressNavigation={onNavigationToPoDetails}
      importSource={ImportSourceEnum.UPLOAD}
      onInfoModalOpenPress={(item) => {
        cartScreenModalGroupRef?.current?.showOrderLineDetailModal(item);
      }}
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
      onInfoModalOpenPress={(item) => {
        cartScreenModalGroupRef?.current?.showOrderLineDetailModal(item);
      }}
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
          tabContainerStyle: [globalStyles.mT10],
          tabViewTextColor:
            colors['lightTheme'].screenTabHeaderColors.tabViewTextColor,
          showBack: true,
        }}
        headerProps={{
          headerText: Strings.CART,
          showNavigator: true,
          subHeaderText: selectedPrincipal?.spaceName,
        }}
      />

      <CartScreenModalGroup
        ref={cartScreenModalGroupRef}
        navigation={navigation}
      />
      <Toast onCrossPress={() => dispatch(hideToast())} />
    </React.Fragment>
  );
};
