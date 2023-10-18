import React from 'react';
import { BottomNavigationStackNavProps } from '../../navigation';
import {
  CartsScreenHeader,
  EmailOrderView,
  ManualOrderView,
  Route,
  SceneMap,
  Strings,
  Toast,
  TabView,
  UploadOrderView,
  ZONOAPPROUTES,
  colors,
  globalStyles,
  CartScreenModalGroup,
  CartScreenModalGroupRefObject,
} from '@zonofi/zono-app';
import {
  POLineData,
  getActivePoOrderFiles,
  store,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { useFocusEffect } from '@react-navigation/native';

const SAFE_MARGINS = 24;
export const CartScreen: React.FC<
  BottomNavigationStackNavProps<'CartScreen'>
> = ({ navigation, route }) => {
  const cartData = getActivePoOrderFiles(store.getState());
  const cartScreenModalGroupRef =
    React.useRef<CartScreenModalGroupRefObject>(null);

  useFocusEffect(
    React.useCallback(() => {
      cartScreenModalGroupRef?.current?.showOrderDetailsCheckOutModal();
    }, [])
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
    <ManualOrderView cartData={cartData} onDeletePress={onDeletePress} />
  );

  const SecondRoute = () => (
    <UploadOrderView
      cartData={cartData}
      onPressNavigation={onNavigationToPoDetails}
    />
  );

  const ThirdRoute = () => (
    <EmailOrderView
      cartData={cartData}
      onPressNavigation={onNavigationToPoDetails}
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
        SceneList={sceneList}
        renderScene={renderScene}
        tabBarConfig={{
          height: 32,
          safeMargins: SAFE_MARGINS,
          tabsTextColor: colors['lightTheme'].grey,
          tabSliderTextColor: colors['lightTheme'].textTertiary,
          tabViewBackgroundColor: colors['lightTheme'].secondary,
          tabSliderBackgroundColor: colors['lightTheme'].crayolaBlue,
          showBack: true,
          belowTabBarComponent,
          tabContainerStyle: [globalStyles.mV12],
        }}
        bottomInsets={route?.params?.bottomInsets}
      />
      <CartScreenModalGroup
        ref={cartScreenModalGroupRef}
        cartData={cartData}
        navigation={navigation}
      />
      <Toast />
    </React.Fragment>
  );
};
