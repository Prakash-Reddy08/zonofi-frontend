import React from 'react';
import { RootStackNavProps } from '../../navigation';
import {
  Button,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  FeedsModal,
  IconTextBox,
  OrdersAndDashboardInfo,
  PlaceOrderBanner,
  PoweredBy,
  SVGS,
  Strings,
  ZONOAPPROUTES,
  colors,
  globalStyles,
  OrderSummarySection,
  ACTUAL_WIDTH,
  ACTUAL_HEIGHT,
  Avatar,
  AppName,
  QuickLinksGroupSalesRep,
  GradientButton,
} from '@zonofi/zono-app';
import {
  EntityType,
  getBottomTabBarHeight,
  getCartSummary,
  getSelectedPrincipalAccount,
  getUserData,
  useAppSelector,
  useRecordVisitMutation,
} from '@zonofi/seller-rtk-store';
import BottomSheet, {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import Icon from 'react-native-easy-icon';
import {
  Canvas,
  Rect,
  vec,
  RadialGradient,
  BlendMode,
  Blend,
} from '@shopify/react-native-skia';
import { SafeAreaView } from 'react-native-safe-area-context';
import UltimateConfig from 'react-native-ultimate-config';
import Animated, {
  Easing,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

export const SalesRepPrincipalDetailsScreen: React.FC<
  RootStackNavProps<'SalesRepPrincipalDetailsScreen'>
> = ({ navigation }) => {
  const bottomTabBarHeight = useAppSelector(getBottomTabBarHeight);
  const bottomSheetModalRef = React.useRef<BottomSheetModal>(null);

  const snapPoints = React.useMemo(() => ['CONTENT_HEIGHT'], []);
  const {
    animatedHandleHeight,
    animatedSnapPoints,
    animatedContentHeight,
    handleContentLayout,
  } = useBottomSheetDynamicSnapPoints(snapPoints);

  // const userDetails = useAppSelector(getUserData)
  const selectedPrincipalAccount = useAppSelector(getSelectedPrincipalAccount);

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
  const yellowAnimatedRadius = useSharedValue(0); // Initial radius value
  const purpleAnimatedRadius = useSharedValue(0);
  const startAnimation = () => {
    yellowAnimatedRadius.value = withTiming(
      ACTUAL_WIDTH / 1.3, // Target radius value
      {
        duration: 2000, // Animation duration in milliseconds
        easing: Easing.elastic(3), // Easing function
      }
    );

    purpleAnimatedRadius.value = withTiming(
      ACTUAL_WIDTH / 1.5, // Target radius value
      {
        duration: 2000, // Animation duration in milliseconds
        easing: Easing.elastic(3), // Easing function
      }
    );
  };

  React.useEffect(() => {
    startAnimation();
  }, []);

  const cartCount = useAppSelector(getCartSummary)?.totalSKUCount;

  // const [post,respones] = useRecordVisitMutation()

  return (
    <SafeAreaView
      style={[
        globalStyles.flex1,
        // globalStyles.pT16,
        { backgroundColor: colors['lightTheme'].white },
      ]}
    >
      <Button title="press" onPress={startAnimation} />
      <Canvas
        style={[
          globalStyles.posAbsolute,
          // { top: ACTUAL_HEIGHT * 0.1 },
          globalStyles.width100,
          globalStyles.height100,
        ]}
      >
        <Rect x={0} y={0} width={ACTUAL_WIDTH} height={ACTUAL_HEIGHT}>
          <Blend mode={'multiply'}>
            <RadialGradient
              c={{ x: -ACTUAL_WIDTH / 6, y: ACTUAL_HEIGHT / 3.5 }}
              r={yellowAnimatedRadius} // Adjust the radius as needed
              mode={'clamp'}
              colors={['rgba(250, 173, 48, 0.1)', 'white']}
            />
            <RadialGradient
              c={{ x: ACTUAL_WIDTH, y: ACTUAL_HEIGHT / 1.5 }}
              r={purpleAnimatedRadius}
              colors={['rgba(140, 26, 240, 0.1)', 'white']}
            />
          </Blend>
        </Rect>
      </Canvas>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View
          style={[
            globalStyles.flexRowAlStartJcSpaceBetn,
            globalStyles.paddingHo25,
          ]}
        >
          <TouchableOpacity
            onPress={() => {
              navigation.canGoBack() && navigation.goBack();
            }}
          >
            <Icon
              type="entypo"
              name="chevron-thin-left"
              size={27}
              color={colors['lightTheme'].brandiesBlue}
            />
          </TouchableOpacity>
          <View style={[globalStyles.flexColAlCenterJcCenter]}>
            <Avatar
              profileUrl={selectedPrincipalAccount?.profilePic}
              title={selectedPrincipalAccount?.customerName}
            />
            <Text style={[globalStyles.poppinSemiBold16]}>
              {selectedPrincipalAccount?.spaceName}
            </Text>
            <Text style={[globalStyles.poppinMedium12]}>
              {selectedPrincipalAccount?.spaceName}
            </Text>

            <TouchableOpacity
              style={[
                {
                  backgroundColor:
                    colors['lightTheme'].brandiesBlue10PercentOpacity,
                },
                globalStyles.pH12,
                globalStyles.pV2,
                globalStyles.borderRd32,
              ]}
              onPress={() => {
                bottomSheetModalRef?.current?.present();
              }}
            >
              <Text
                style={[
                  globalStyles.poppinMedium14,
                  { color: colors['lightTheme'].brandiesBlue },
                ]}
              >
                Check-In
              </Text>
            </TouchableOpacity>
          </View>
          <TouchableOpacity
            onPress={() => {
              navigation.navigate(ZONOAPPROUTES.CART_STACK, {
                screen: ZONOAPPROUTES.CART_SCREEN,
              });
            }}
          >
            <Icon
              type="material-community"
              name="cart-outline"
              size={27}
              color={colors['lightTheme'].mediumGrey}
            />
            {cartCount > 0 && (
              <View
                style={[
                  {
                    minWidth: 20,
                    paddingHorizontal: 1,
                    borderRadius: 10,
                    position: 'absolute',
                    left: 12,
                    bottom: 10,
                    flexWrap: 'nowrap',
                  },
                  { backgroundColor: colors['lightTheme'].darkRed },
                ]}
              >
                <Text
                  style={[
                    globalStyles.textAlignCenter,
                    globalStyles.poppinSemiBold10,
                    {
                      color: colors['lightTheme'].white,
                    },
                  ]}
                >
                  {cartCount}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
        <View style={[globalStyles.mT12]}>
          <Text
            style={[
              globalStyles.poppinSemiBold14,
              { color: colors['lightTheme'].textPrimary },
              styles.scrollHeader,
            ]}
          >
            {`${Strings.ORDERS}`}
          </Text>
          <OrderSummarySection />
        </View>
        <QuickLinksGroupSalesRep navigation={navigation} />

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
            globalStyles.mB20,
            globalStyles.mH10,
          ]}
        >
          <Text
            style={[
              globalStyles.calibriBoldItalic50,
              { color: colors['lightTheme'].textSecondary },
            ]}
          >
            {UltimateConfig.APP === AppName.PHARMCONNECT
              ? Strings.EMPOWER_DIST
              : Strings.DIGITIZE_DIST}
          </Text>
          <PoweredBy />
        </View>
      </ScrollView>
      <BottomSheetModal
        ref={bottomSheetModalRef}
        index={0}
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        handleIndicatorStyle={{ height: 0 }}
        style={styles.shadowEffect}
      >
        <BottomSheetView
          style={[globalStyles.flexColAlCenterJcCenter]}
          onLayout={handleContentLayout}
        >
          <SVGS.MapPin />
          <Text
            style={[
              globalStyles.poppinBold20,
              globalStyles.mB8,
              globalStyles.mT30,
            ]}
          >
            {Strings.CHECKIN}
          </Text>
          <Text style={[globalStyles.poppinRegular14, globalStyles.flexWrap]}>
            {Strings.YOU_SURE_CHECK_IN_X.replace(
              'X',
              selectedPrincipalAccount.spaceName
            )}
          </Text>

          <GradientButton
            onPress={() => {
              // post({
              //   customerId: selectedPrincipalAccount.inviteId,
              //   userId: userDetails.id,
              //   lat: ,
              //   lng
              // })
            }}
            containerStyle={[
              globalStyles.alignItemsCenter,
              globalStyles.borderRd6,
              globalStyles.pV16,
              globalStyles.mH16,
              globalStyles.mT30,
            ]}
            gradientColor={['#183FCD', '#1439BB', '#1231A6']}
            text="Yes, Check In"
          />

          <TouchableOpacity style={[globalStyles.mV25]}>
            <Text style={[globalStyles.poppinBold16, { color: '#004DBF' }]}>
              {Strings.CANCEL}
            </Text>
          </TouchableOpacity>
        </BottomSheetView>
      </BottomSheetModal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  scrollHeader: {
    lineHeight: 24,
    marginLeft: 10,
    marginBottom: 8,
  },
  shadowEffect: {
    shadowColor: colors['lightTheme'].black,
    shadowOffset: {
      width: 0,
      height: 11,
    },
    shadowOpacity: 0.57,
    shadowRadius: 15.19,

    elevation: 23,
  },
});
