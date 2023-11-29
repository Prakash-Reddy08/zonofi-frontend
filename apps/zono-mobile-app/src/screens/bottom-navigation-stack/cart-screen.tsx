import React from 'react';
import { CartStackNavProps } from '../../navigation';
import {
  CartsScreenHeader,
  EmailOrderView,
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
} from '@zonofi/zono-app';
import {
  POLineData,
  getSelectedPrincipalAccount,
  getTabsCurrentIndex,
  store,
  useLazyListCartQuery,
} from '@zonofi/seller-rtk-store';
import { useFocusEffect } from '@react-navigation/native';
import _ from 'lodash';

const SAFE_MARGINS = 24;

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

  const FirstRoute = () => <ManualOrderView onDeletePress={onDeletePress} />;

  const SecondRoute = () => (
    <CartScreenOrderView
      getCartList={getCartList}
      onPressNavigation={onNavigationToPoDetails}
      importSource={ImportSourceEnum.UPLOAD}
    />
  );

  const ThirdRoute = () => (
    <CartScreenOrderView
      getCartList={getCartList}
      onPressNavigation={onNavigationToPoDetails}
      importSource={ImportSourceEnum.EMAIL}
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
    { key: 'third', title: Strings.EMAIL_ORDER },
  ];

  return (
    <React.Fragment>
      <TabView
        currScreenName={ZONOAPPROUTES.CART_SCREEN}
        SceneList={sceneList}
        renderScene={renderScene}
        tabBarConfig={{
          height: 32,
          safeMargins: SAFE_MARGINS,
          tabsTextColor: colors['lightTheme'].grey,
          tabSliderTextColor: colors['lightTheme'].textTertiary,
          tabViewBackgroundColor: colors['lightTheme'].secondary,
          tabSliderBackgroundColor: colors['lightTheme'].crayolaBlue,
          textStyle: globalStyles.poppinSemiBold14,
          showBack: true,
          belowTabBarComponent,
          tabContainerStyle: [globalStyles.mV12],
        }}
        bottomInsets={route?.params?.bottomInsets}
      />
      <CartScreenModalGroup
        ref={cartScreenModalGroupRef}
        navigation={navigation}
      />
      <Toast position={{ top: 120 }} />
    </React.Fragment>
  );
};
