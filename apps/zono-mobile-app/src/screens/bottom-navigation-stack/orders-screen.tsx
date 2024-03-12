import React, { useCallback, useMemo, useState } from 'react';
import { BottomNavigationStackNavProps } from '../../navigation';
import {
  AppName,
  AppliedFilters,
  InitialSortValues,
  ListInputItemOptions,
  OrdersScreenHeader,
  OrdersScreenSearchModal,
  OrdersView,
  RNSmartFilter,
  Route,
  SceneMap,
  SortDirection,
  SortFilters,
  Strings,
  TabView,
  TrackPOView,
  ZONOAPPROUTES,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  clearAppliedFilter,
  dispatch,
  updateSortField,
  updateSearchKey,
  useAppSelector,
  getTabsCurrentIndex,
} from '@zonofi/seller-rtk-store';
import { useFocusEffect } from '@react-navigation/native';
import { DatePickerModal } from 'react-native-paper-dates';
import moment from 'moment';
import Config from 'react-native-ultimate-config';
import {
  SafeAreaView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
  Animated as RNAnimated,
  StyleSheet,
} from 'react-native';
import {
  useSafeAreaFrame,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import Icon from 'react-native-easy-icon';
import { getDefaultHeaderHeight } from '@react-navigation/elements';
import { BlurView } from '@react-native-community/blur';

const SLIDER_MARGIN = 50;
const SLIDER_HEIGHT = 32;
const SAFE_MARGINS = SLIDER_MARGIN * 2;
const AnimatedBlurView = RNAnimated.createAnimatedComponent(BlurView);
export const OrdersScreen: React.FC<
  BottomNavigationStackNavProps<'OrdersScreen'>
> = ({ navigation, route }) => {
  // ref
  const bottomSheetModalRef = React.useRef<BottomSheetModal>(null);
  const ordersScreenSearchFilterBottomSheetModalRef =
    React.useRef<BottomSheetModal>(null);

  // callbacks
  const handlePresentModalPress = React.useCallback(() => {
    bottomSheetModalRef.current?.present();
  }, []);

  const [dateRange, setDateRange] = useState<{
    startDate: string;
    endDate: string;
  }>({
    startDate: moment().subtract(30, 'days').toString(),
    endDate: moment().endOf('day').toString(),
  });

  const [openDateRange, setOpenDateRange] = useState(false);

  const { top } = useSafeAreaInsets();
  // const frame = useSafeAreaFrame();
  // const headerHeight = getDefaultHeaderHeight(frame, false, top);
  const [headerHeight, setHeaderHeight] = React.useState(0);
  const headerTransparentOnScroll = new RNAnimated.Value(0);

  const onDismiss = React.useCallback(() => {
    setOpenDateRange(false);
  }, [setOpenDateRange]);

  const onConfirm = React.useCallback(
    ({ startDate, endDate }) => {
      setOpenDateRange(false);
      setDateRange({ startDate: startDate, endDate: endDate });
    },
    [setOpenDateRange, setDateRange]
  );

  useFocusEffect(
    useCallback(() => {
      return () => {
        dispatch(clearAppliedFilter());
        dispatch(updateSearchKey(''));
      };
    }, [])
  );

  const navigateToOrderDetails = (id: number) => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.ORDER_STACK, {
      screen: ZONOAPPROUTES.ORDER_DETAILS_SCREEN,
      params: { id: id },
    });
  };

  const navigateToPODetails = (id: string) => {
    // @ts-ignore
    navigation.navigate(ZONOAPPROUTES.ORDER_STACK, {
      screen: ZONOAPPROUTES.TRACKPO_DETAILS_SCREEN,
      params: { id: id },
    });
  };

  const belowTabBarComponent = () => {
    return (
      <OrdersScreenHeader
        onPressSearchBar={() => {
          ordersScreenSearchFilterBottomSheetModalRef?.current?.present();
        }}
        onCalendarPress={() => setOpenDateRange(true)}
        onSliderPress={handlePresentModalPress}
      />
    );
  };

  const currentTabConfig = useAppSelector(getTabsCurrentIndex);
  const currentTabIndex = currentTabConfig[ZONOAPPROUTES.ORDERS_SCREEN];

  const FirstRoute = () => (
    <OrdersView navigate={navigateToOrderDetails} dateRange={dateRange} />
  );

  const SecondRoute = () => (
    <TrackPOView navigate={navigateToPODetails} dateRange={dateRange} />
  );

  const renderScene = SceneMap({
    first: FirstRoute,
    second: SecondRoute,
  });

  const sceneList: Route[] = [
    { key: 'first', title: Strings.ORDERS },
    { key: 'second', title: Strings.TRACK_PO },
  ];

  const appliedFilterComponent = () => {
    return (
      <AppliedFilters
        openFilters={() => {
          handlePresentModalPress();
        }}
        initialSortValue={InitialSortValues.initialOrderSort}
      />
    );
  };

  return (
    <React.Fragment>
      {Config.APP === AppName.PHARMCONNECT ? (
        <TabView
          currScreenName={ZONOAPPROUTES.ORDERS_SCREEN}
          SceneList={sceneList}
          renderScene={renderScene}
          tabBarConfig={{
            height: SLIDER_HEIGHT,
            safeMargins: SAFE_MARGINS,
            tabsTextColor: colors['lightTheme'].textTertiary,
            tabSliderTextColor: colors['lightTheme'].crayolaBlue,
            tabContainerStyle: [globalStyles.mV12],
            tabViewTextColor: colors['lightTheme'].textTertiary,
            tabViewBackgroundColor: colors['lightTheme'].white60Opacity,
            belowTabBarComponent: belowTabBarComponent,
            appliedFilterComponent: appliedFilterComponent,
            showBack: true,
          }}
          bottomInsets={route?.params?.bottomInsets}
        />
      ) : (
        <View
          style={[
            globalStyles.flex1,
            { backgroundColor: colors['lightTheme'].background },
          ]}
        >
          <OrdersView
            paddingTop={headerHeight + top}
            navigate={navigateToOrderDetails}
            dateRange={dateRange}
            headerTransparentOnScroll={headerTransparentOnScroll}
          />
          <View
            onLayout={(event) => {
              if (event.nativeEvent.layout.height !== headerHeight) {
                setHeaderHeight(event.nativeEvent.layout.height);
              }
            }}
            style={[
              { backgroundColor: colors['lightTheme'].transparent },
              { flexDirection: 'column', justifyContent: 'space-between' },
              globalStyles.pV16,
              globalStyles.bottomBorderR12,
              globalStyles.posAbsolute,
              globalStyles.width100,

              { top: top },
            ]}
          >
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
                globalStyles.flexRowAlCenterJcSpaceBetn,
                globalStyles.pH20,
              ]}
            >
              <Text
                style={[
                  globalStyles.poppinSemiBold18,
                  globalStyles.mL12,
                  { color: colors['lightTheme'].textFive },
                ]}
              >
                {Strings.ORDERS}
              </Text>

              <View style={[globalStyles.flexRowAlCenter]}>
                <TouchableOpacity
                  onPress={() => {
                    ordersScreenSearchFilterBottomSheetModalRef?.current?.present();
                  }}
                >
                  <Icon
                    name="search1"
                    type="antdesign"
                    size={25}
                    color={colors['lightTheme'].textFive}
                  />
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => {
                    setOpenDateRange(true);
                  }}
                >
                  <Icon
                    name="calendar"
                    type="antdesign"
                    size={25}
                    color={colors['lightTheme'].textFive}
                    style={[globalStyles.mH16]}
                  />
                </TouchableOpacity>
                <TouchableOpacity onPress={handlePresentModalPress}>
                  <Icon
                    name="sliders"
                    type="font-awesome"
                    size={25}
                    color={colors['lightTheme'].textFive}
                  />
                </TouchableOpacity>
              </View>
            </View>

            <AppliedFilters
              openFilters={() => {
                handlePresentModalPress();
              }}
              initialSortValue={InitialSortValues.initialOrderSort}
            />
          </View>
        </View>
      )}
      <OrdersScreenSearchModal
        ref={ordersScreenSearchFilterBottomSheetModalRef}
        navigateToOrderDetails={navigateToOrderDetails}
        navigateToPoDetails={navigateToPODetails}
        placeholderText={
          currentTabIndex === 0
            ? Strings.SEARCH_BY_ORDER_PO_CO_NUMBER
            : Strings.SEARCH_BY_PO_NUMBER
        }
      />
      <RNSmartFilter
        ref={bottomSheetModalRef}
        listInputItemOptions={[
          ListInputItemOptions.cfa,
          ListInputItemOptions.headDivisions,
          ListInputItemOptions.orderStatus,
        ]}
        sortFilters={[
          SortFilters.orderDateFilter,
          SortFilters.skuCountFilter,
          SortFilters.orderAmountFilter,
          SortFilters.orderSavingsFilter,
        ]}
        initialSortField={InitialSortValues.initialOrderSort}
      />
      <DatePickerModal
        locale="en"
        mode="range"
        visible={openDateRange}
        onDismiss={onDismiss}
        startDate={moment(dateRange.startDate).toDate()}
        endDate={moment(dateRange.endDate).toDate()}
        onConfirm={onConfirm}
        saveLabel="save"
        label="Select Range"
      />
    </React.Fragment>
  );
};
