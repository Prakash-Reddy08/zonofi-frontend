import React from 'react';
import {
  BottomNavigationStackNavProps,
  RootStackNavProps,
} from '../../navigation';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  AsyncStorageKeys,
  EmitterKeys,
  FeedsModal,
  IconTextBox,
  LedgerInfoScroll,
  OrdersAndDashboardInfo,
  PlaceOrderBanner,
  PoweredBy,
  HomeScreenHeader,
  SVGS,
  Strings,
  TourGuideConfig,
  ZONOAPPROUTES,
  colors,
  getDataFromAsyncStorage,
  globalStyles,
  OrderSummarySection,
  ACTUAL_WIDTH,
  ACTUAL_HEIGHT,
  Avatar,
  AppName,
} from '@zonofi/zono-app';
import {
  EntityType,
  getBottomTabBarHeight,
  getSelectedPrincipalAccount,
  getUserData,
  useAppSelector,
  useUpdateFCMTokenMutation,
} from '@zonofi/seller-rtk-store';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { CopilotStep, useCopilot } from 'react-native-copilot';
import { emitter } from '../../app/App';
import Icon from 'react-native-easy-icon';
import {
  Canvas,
  Rect,
  SweepGradient,
  Skia,
  Shader,
  vec,
  RadialGradient,
} from '@shopify/react-native-skia';
import { SafeAreaView } from 'react-native-safe-area-context';
import UltimateConfig from 'react-native-ultimate-config';

export const SalesRepPrincipalDetailsScreen: React.FC<
  RootStackNavProps<'SalesRepPrincipalDetailsScreen'>
> = ({ navigation }) => {
  const [guidedTourComplete, setGuidedTourComplete] = React.useState(true);
  const bottomTabBarHeight = useAppSelector(getBottomTabBarHeight);
  const bottomInsets = React.useMemo(
    () => bottomTabBarHeight,
    [bottomTabBarHeight]
  );
  const bottomSheetModalRef = React.useRef<BottomSheetModal>(null);
  const handlePresentModalPress = React.useCallback(() => {
    bottomSheetModalRef.current?.present();
  }, []);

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

  return (
    <SafeAreaView style={[globalStyles.flex1, globalStyles.pT16]}>
      <StatusBar backgroundColor={colors['lightTheme'].primary} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View
          style={[
            globalStyles.posAbsolute,
            globalStyles.posLeft0,
            globalStyles.posRight0,
            globalStyles.posTop0,
            globalStyles.width100,
            globalStyles.height100,
          ]}
        >
          {/* <Canvas style={{ flex: 1 }}>
            <Rect x={0} y={0} width={256} height={256}>
              <RadialGradient
                c={vec(128, 128)}
                r={128}
                colors={['blue', 'yellow']}
              />
            </Rect>
          </Canvas> */}
          <SVGS.ConnectedDots
            width={ACTUAL_WIDTH}
            height={ACTUAL_HEIGHT}
            viewBox={`0 0 ${ACTUAL_WIDTH} ${ACTUAL_HEIGHT}`}
          />
        </View>
        <View style={[globalStyles.flexRowAlStartJcSpaceBetn]}>
          <Icon type="antdesign" name="left" size={24} />
          <View style={[globalStyles.flexColAlCenterJcCenter]}>
            <Avatar
              profileUrl={selectedPrincipalAccount?.profilePic}
              title={selectedPrincipalAccount?.spaceName}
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
          <Icon type="material-community" name="cart-outline" size={24} />
        </View>
        <View style={[globalStyles.mT12]}>
          <Text
            style={[
              globalStyles.poppinSemiBold14,
              { color: colors['lightTheme'].textTertiary },
              styles.scrollHeader,
            ]}
          >
            {`${Strings.ORDERS}`}
          </Text>
          <OrderSummarySection />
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
              globalStyles.gap8,
            ]}
          >
            <IconTextBox
              Icon={<SVGS.ShoppingBag />}
              text={Strings.CATALOG}
              onPress={() => {
                //@ts-ignore
                navigation.navigate(ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK, {
                  screen: ZONOAPPROUTES.PRODUCTS_SCREEN,
                });
              }}
            />

            <IconTextBox
              Icon={<SVGS.LedgerBook />}
              text={Strings.LEDGER}
              comingSoon={true}
              onPress={() => {
                //@ts-ignore
                navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
                  screen: ZONOAPPROUTES.LEDGER_SCREEN,
                });
              }}
            />
          </View>
        </View>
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
        <FeedsModal
          ref={bottomSheetModalRef}
          entityTypes={[EntityType.Order, EntityType.Claim]}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  scrollHeader: {
    lineHeight: 24,
    marginLeft: 10,
    marginBottom: 8,
  },
});
