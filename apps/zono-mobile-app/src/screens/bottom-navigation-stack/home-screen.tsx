import React from 'react';
import { BottomNavigationStackNavProps } from '../../navigation';
import { StatusBar, StyleSheet, Text, View, Animated } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  AsyncStorageKeys,
  EmitterKeys,
  FeedsModal,
  OrdersAndDashboardInfo,
  PlaceOrderBanner,
  PoweredBy,
  HomeScreenHeader,
  Strings,
  ZONOAPPROUTES,
  colors,
  getDataFromAsyncStorage,
  globalStyles,
  OrderSummarySection,
  ACTUAL_HEIGHT,
  QuickLinksGroup,
  AppName,
} from '@zonofi/zono-app';
import {
  EntityType,
  getBottomTabBarHeight,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useCopilot } from 'react-native-copilot';
import { emitter } from '../../app/App';
import UltimateConfig from 'react-native-ultimate-config';
import { BlurView } from '@react-native-community/blur';
// import Animated, { useSharedValue } from 'react-native-reanimated';

const AnimatedBlurView = Animated.createAnimatedComponent(BlurView);

export const HomeScreen: React.FC<
  BottomNavigationStackNavProps<'HomeScreen'>
> = ({ navigation }) => {
  const [guidedTourComplete, setGuidedTourComplete] = React.useState(true);
  const bottomTabBarHeight = useAppSelector(getBottomTabBarHeight);
  const [scrollPosition, setScrollPosition] = React.useState(0);
  const bottomInsets = React.useMemo(
    () => bottomTabBarHeight,
    [bottomTabBarHeight]
  );
  const bottomSheetModalRef = React.useRef<BottomSheetModal>(null);
  const handlePresentModalPress = React.useCallback(() => {
    bottomSheetModalRef.current?.present();
  }, []);
  const forceRender = new Animated.Value(scrollPosition);
  const isPharmConnect = UltimateConfig.APP == AppName.PHARMCONNECT;

  const { goToNth } = useCopilot();

  React.useEffect(() => {
    getData();
  }, []);

  React.useEffect(() => {
    getData();
    const listener = () => {
      // @ts-ignore
      navigation.navigate(ZONOAPPROUTES.PRINCIPAL_STACK, {
        screen: ZONOAPPROUTES.PRINCIPAL_SELECTION_SCREEN,
      });
    };

    emitter.on(EmitterKeys.ONLASTPAGECHANGE, listener);

    return () => {
      emitter.off(EmitterKeys.ONLASTPAGECHANGE, listener);
    };
  }, []);

  const navigateToProducts = () => {
    navigation.navigate(ZONOAPPROUTES.PRODUCTS_SCREEN);
  };
  const navigateToOrders = () => {
    navigation.navigate(ZONOAPPROUTES.ORDERS_SCREEN);
  };
  const navigateToReturns = () => {
    navigation.navigate(ZONOAPPROUTES.RETURNS_SCREEN);
  };
  const navigateToInvoice = () => {
    navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
      //@ts-ignore
      screen: ZONOAPPROUTES.INVOICE_SCREEN,
    });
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

  const getData = async () => {
    try {
      const value = await getDataFromAsyncStorage(
        AsyncStorageKeys.GUDIDEDTOURCOMPLETE
      );
      const value1 = await getDataFromAsyncStorage(
        AsyncStorageKeys.GUIDEDTOURSKIPPED
      );
      if (value !== null || value1 === 'true') {
        setGuidedTourComplete(true);
      } else {
        setGuidedTourComplete(isPharmConnect ? false : true);
      }
    } catch (e) {}
  };

  const handleScroll = (event) => {
    const position = event.nativeEvent.contentOffset.y;
    setScrollPosition(position);
  };

  return (
    <View
      style={[
        globalStyles.flex1,
        // globalStyles.mT24,
        // globalStyles.mB24,
        { backgroundColor: colors['lightTheme'].homeScreen.header },
      ]}
    >
      <StatusBar backgroundColor={colors['lightTheme'].homeScreen.header} />

      <Animated.ScrollView
        scrollEventThrottle={30}
        onScroll={(event) => {
          Animated.event(
            [
              {
                nativeEvent: {
                  contentOffset: {
                    y: forceRender,
                  },
                },
              },
            ],
            {
              useNativeDriver: true,
            }
          );
          handleScroll(event);
        }}
        contentContainerStyle={{
          marginTop: ACTUAL_HEIGHT * 0.15,
        }}
        showsVerticalScrollIndicator={false}
      >
        <LinearGradient
          colors={Object.values(
            colors['lightTheme'].homeScreen.backgroundGradient
          )}
          onLayout={() => {
            if (!guidedTourComplete) {
              goToNth(2);
            }
          }}
          locations={[0, 0.4]}
          style={{ marginBottom: bottomInsets + ACTUAL_HEIGHT * 0.15 }}
        >
          <View style={[globalStyles.mT12]}>
            <Text
              style={[
                globalStyles.poppinSemiBold14,
                { color: colors['lightTheme'].homeScreenHeaderText },
                styles.scrollHeader,
              ]}
            >
              {`${Strings.ORDS_SUMM}`}
            </Text>
            <OrderSummarySection />
          </View>
          <QuickLinksGroup navigation={navigation} />
          <PlaceOrderBanner navigateToProducts={navigateToProducts} />
          <OrdersAndDashboardInfo
            navigateToOrders={navigateToOrders}
            navigateToOrderDetails={navigateToOrderDetails}
            navigateToReturns={navigateToReturns}
            navigateToReturnDetails={navigateToReturnDetails}
            navigateToInvoices={navigateToInvoice}
          />
          <View
            style={[
              globalStyles.flexColAlFlexStartJcCenter,
              globalStyles.mB10,
              globalStyles.mH10,
              globalStyles.gap12,
            ]}
          >
            <Text
              style={[
                globalStyles.calibriBoldItalic50,
                {
                  color: colors['lightTheme'].textSecondary,
                },
              ]}
            >
              {UltimateConfig.APP === AppName.PHARMCONNECT
                ? Strings.EMPOWER_DIST
                : Strings.DIGITIZE_DIST}
            </Text>
            <PoweredBy
              textStyle={[
                UltimateConfig.APP === AppName.PHARMCONNECT
                  ? globalStyles.poppinRegular12
                  : globalStyles.poppinRegular10,
                { color: colors['lightTheme'].textPrimary },
              ]}
            />
          </View>
          <FeedsModal
            ref={bottomSheetModalRef}
            entityTypes={[EntityType.Order, EntityType.Claim]}
          />
        </LinearGradient>
      </Animated.ScrollView>

      <AnimatedBlurView
        style={[
          StyleSheet.absoluteFill,
          {
            height: ACTUAL_HEIGHT * 0.15,
            opacity: forceRender.interpolate({
              inputRange: [0, 10],
              outputRange: [0, 1],
            }),
          },
        ]}
        blurType="light"
        reducedTransparencyFallbackColor="black"
      />
      <View style={[globalStyles.posAbsolute]}>
        <HomeScreenHeader
          navigateToFeeds={() => {
            handlePresentModalPress();
          }}
          openDrawer={() => {
            if (isPharmConnect) {
              navigation.navigate(ZONOAPPROUTES.PRINCIPAL_STACK, {
                screen: ZONOAPPROUTES.PRINCIPAL_SELECTION_SCREEN,
              });
            } else {
              navigation?.canGoBack && navigation?.goBack();
            }
          }}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  scrollHeader: {
    lineHeight: 24,
    marginLeft: 10,
    marginBottom: 8,
  },
});
