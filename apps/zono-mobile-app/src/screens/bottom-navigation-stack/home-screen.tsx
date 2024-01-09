import React from 'react';
import { BottomNavigationStackNavProps } from '../../navigation';
import { ScrollView, StatusBar, StyleSheet, Text, View } from 'react-native';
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
} from '@zonofi/zono-app';
import {
  EntityType,
  getBottomTabBarHeight,
  getUserData,
  useAppSelector,
  useUpdateFCMTokenMutation,
} from '@zonofi/seller-rtk-store';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { CopilotStep, useCopilot } from 'react-native-copilot';
import { emitter } from '../../app/App';

export const HomeScreen: React.FC<
  BottomNavigationStackNavProps<'HomeScreen'>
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
      if (value !== null) {
        setGuidedTourComplete(true);
      } else {
        setGuidedTourComplete(false);
      }
    } catch (e) {}
  };
  return (
    <View style={[globalStyles.flex1]}>
      <StatusBar backgroundColor={colors['lightTheme'].primary} />
      <ScrollView
        stickyHeaderIndices={[0]}
        showsVerticalScrollIndicator={false}
      >
        <HomeScreenHeader
          navigateToFeeds={() => {
            handlePresentModalPress();
          }}
          openDrawer={() => {
            navigation.navigate(ZONOAPPROUTES.PRINCIPAL_STACK, {
              screen: ZONOAPPROUTES.PRINCIPAL_SELECTION_SCREEN,
            });
          }}
        />
        <LinearGradient
          colors={[
            colors['lightTheme'].primary,
            colors['lightTheme'].secondary,
          ]}
          onLayout={() => {
            if (!guidedTourComplete) {
              goToNth(2);
            }
          }}
          locations={[0, 0.4]}
          style={{ marginBottom: bottomInsets }}
        >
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
            <SVGS.ConnectedDots
              width={ACTUAL_WIDTH}
              height={ACTUAL_HEIGHT}
              viewBox={`0 0 ${ACTUAL_WIDTH} ${ACTUAL_HEIGHT}`}
            />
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
              <CopilotStep
                text={TourGuideConfig.four.text}
                order={TourGuideConfig.four.order}
                name={TourGuideConfig.four.name}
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
              </CopilotStep>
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
              {Strings.EMPOWER_DIST}
            </Text>
            <PoweredBy />
          </View>
          <FeedsModal
            ref={bottomSheetModalRef}
            entityTypes={[EntityType.Order, EntityType.Claim]}
          />
        </LinearGradient>
      </ScrollView>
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
