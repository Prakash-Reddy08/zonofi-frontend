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
      {Config.APP === AppName.PHARMCONNECT ? (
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
      ) : (
        <SafeAreaView
          style={[
            globalStyles.flex1,
            {
              marginBottom: route?.params?.bottomInsets,
              backgroundColor: colors['lightTheme'].background,
            },
          ]}
        >
          <ManualOrderView
            paddingTop={headerHeight - insets.top}
            onDeletePress={onDeletePress}
            headerTransparentOnScroll={headerTransparentOnScroll}
          />
          {/* <StatusBar
            backgroundColor={colors['lightTheme'].header}
            barStyle="dark-content"
          /> */}
          <View style={[globalStyles.posAbsolute, globalStyles.width100]}>
            <AnimatedBlurView
              style={[
                StyleSheet.absoluteFill,
                {
                  opacity: headerTransparentOnScroll.interpolate({
                    inputRange: [0, 20],
                    outputRange: [0, 1],
                  }),
                },
              ]}
              blurType="light"
              reducedTransparencyFallbackColor="black"
            />
            <View
              style={[
                {
                  backgroundColor:
                    UltimateConfig.APP === AppName.PHARMCONNECT
                      ? colors['lightTheme'].header
                      : colors['lightTheme'].transparent,
                  height: headerHeight,
                },
                globalStyles.flexRowAlCenterJcSpaceBetn,
                globalStyles.pH20,
                // globalStyles.pV20,
                globalStyles.bottomBorderR12,
              ]}
            >
              <View style={[globalStyles.flexRowAlCenter]}>
                <Text
                  style={[
                    globalStyles.poppinSemiBold18,
                    globalStyles.mL12,
                    {
                      color: colors['lightTheme'].textFive,
                    },
                  ]}
                >
                  {Strings.CART_PO_DETAILS}
                </Text>
              </View>

              <TouchableOpacity
                onPress={() => {
                  cartScreenModalGroupRef?.current?.showSearchModal();
                }}
              >
                <Icon
                  name="search1"
                  type="antdesign"
                  size={25}
                  color={colors['lightTheme'].textFive}
                />
              </TouchableOpacity>
            </View>
          </View>
        </SafeAreaView>
      )}
      <CartScreenModalGroup
        ref={cartScreenModalGroupRef}
        navigation={navigation}
      />
      <Toast position={{ top: 120 }} />
    </React.Fragment>
  );
};
