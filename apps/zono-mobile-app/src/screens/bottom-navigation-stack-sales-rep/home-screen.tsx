import {
  Animated,
  PixelRatio,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { BottomNavigationSalesRepStackNavProps } from '../../navigation';
import {
  BarChart,
  ChartHeader,
  OrderSummaryCard as CustomerSummaryCard,
  FeedsModal,
  HalfDoughnutChart,
  Strings,
  colors,
  globalStyles,
  Header,
  ACTUAL_WIDTH,
  ACTUAL_HEIGHT,
  AppName,
  HomeScreenHeader,
} from '@zonofi/zono-app';
import {
  EntityType,
  getBottomTabBarHeight,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  Blend,
  Canvas,
  RadialGradient,
  Rect,
  useFont,
  usePathValue,
} from '@shopify/react-native-skia';
import { Easing, useSharedValue, withTiming } from 'react-native-reanimated';
import { DonutChart } from './donut-chart';
import Icon from 'react-native-easy-icon';
import { BlurView } from '@react-native-community/blur';
import UltimateConfig from 'react-native-ultimate-config';
import { HomeScreenHeaderSalesRep } from './home-screen-header-sales-rep';
import { DatePickerModal } from 'react-native-paper-dates';
import moment from 'moment';

const customerdata = [
  [
    { headerText: 'Assigned Customers', subText: 'Active 74', amount: '100' },
    { headerText: 'Order Count of Customers', subText: '', amount: '2495' },
  ],
  [
    {
      headerText: 'Orders',
      subText: 'in last 15 days',
      amount: '495',
    },
    {
      headerText: 'Place By You',
      subText: 'in last 15 days',
      amount: '95',
    },
  ],
];
const orderFulfilmentMockData = [
  { x: 1, y: 76, label: '76%', fill: colors['lightTheme'].brandiesBlue },
  { x: 2, y: 24, label: '24%', fill: colors['lightTheme'].grey25Opacity },
];
const orderBouncedMockData = [
  { x: 1, y: 24, label: '24%', fill: colors['lightTheme'].jasperOrange },
  { x: 2, y: 76, label: '76%', fill: colors['lightTheme'].grey25Opacity },
];

const barChartMockData = [
  { x: 1, y: 8 },
  { x: 2, y: 7.5 },
  { x: 3, y: 8.5 },
  { x: 4, y: 9 },
  { x: 5, y: 7 },
];
const AnimatedBlurView = Animated.createAnimatedComponent(BlurView);

export const SalesRepHomeScreen: React.FC<
  BottomNavigationSalesRepStackNavProps<'SalesRepHomeScreen'>
> = () => {
  const bottomSheetModalRef = React.useRef<BottomSheetModal>(null);
  const bottomTabBarHeight = useAppSelector(getBottomTabBarHeight);
  const bottomInsets = React.useMemo(
    () => bottomTabBarHeight,
    [bottomTabBarHeight]
  );

  const handlePresentModalPress = React.useCallback(() => {
    bottomSheetModalRef.current?.present();
  }, []);

  const [dateRange, setDateRange] = React.useState<{
    startDate: string;
    endDate: string;
  }>({
    startDate: moment().subtract(7, 'days').toString(),
    endDate: moment().toString(),
  });

  const [openDateRange, setOpenDateRange] = React.useState(false);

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

  const orderFulfilmentChartData = [
    { data: orderFulfilmentMockData, label: Strings.FULFILMENT_RATE },
    // { data: orderBouncedMockData, label: Strings.BOUNCED_RATE },
  ];

  const yellowAnimatedRadius = useSharedValue(0); // Initial radius value
  const purpleAnimatedRadius = useSharedValue(0);
  const animationDuration = 2000;
  const animationDelay = 1000;

  const centerYellowAnimated = useSharedValue({
    x: ACTUAL_WIDTH * 0.4,
    y: ACTUAL_HEIGHT * 0.1,
  });
  const centerPurpleAnimated = useSharedValue({
    x: ACTUAL_WIDTH * 0.5,
    y: ACTUAL_HEIGHT * 0.4,
  });

  // Animation function
  const startAnimation = () => {
    yellowAnimatedRadius.value = withTiming(
      ACTUAL_WIDTH / 2, // Target radius value
      {
        duration: animationDuration, // Animation duration in milliseconds
        easing: Easing.linear, // Easing function
      }
    );

    purpleAnimatedRadius.value = withTiming(
      ACTUAL_WIDTH / 2, // Target radius value
      {
        duration: animationDuration, // Animation duration in milliseconds
        easing: Easing.linear, // Easing function
      }
    );
  };

  const startAnimationC = () => {
    centerYellowAnimated.value = withTiming(
      { x: ACTUAL_WIDTH * 0.1, y: ACTUAL_HEIGHT * 0.3 }, // Target radius value
      {
        duration: animationDuration, // Animation duration in milliseconds
        easing: Easing.linear, // Easing function
      }
    );

    centerPurpleAnimated.value = withTiming(
      { x: ACTUAL_WIDTH, y: 0 }, // Target radius value
      {
        duration: animationDuration, // Animation duration in milliseconds
        easing: Easing.linear, // Easing function
      }
    );
  };

  // Start animation when component mounts
  React.useEffect(() => {
    startAnimation();
    startAnimationC();
    animateChart();
  }, []);

  const radius = PixelRatio.roundToNearestPixel(90);

  const targetPercentage = 100;
  const animationState = useSharedValue(0);

  const animateChart = () => {
    animationState.value = 0;
    animationState.value = withTiming(targetPercentage, {
      duration: 1250,
      easing: Easing.inOut(Easing.cubic),
    });
  };

  const font = useFont(require('../../assets/fonts/Poppins-Bold.ttf'), 60);
  const smallerFont = useFont(
    require('../../assets/fonts/Poppins-Regular.ttf'),
    25
  );

  const STROKE_WIDTH = 12;
  const [headerHeight, setHeaderHeight] = React.useState(0);

  const forceRender = new Animated.Value(0);

  return (
    <SafeAreaView
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].grey97Opacity },
      ]}
    >
      <Animated.ScrollView
        onScroll={Animated.event(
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
        )}
        contentContainerStyle={[
          globalStyles.gap12,
          {
            backgroundColor: colors['lightTheme'].grey97Opacity,
            // marginTop: headerHeight,
            paddingTop: headerHeight,
            paddingBottom: bottomInsets,
          },
        ]}
      >
        <View style={{ flex: 1 }}>
          <View
            style={{
              position: 'absolute',
              width: '100%',
              height: '100%',
            }}
          >
            <Canvas style={[globalStyles.flex1]}>
              <Rect x={0} y={0} width={ACTUAL_WIDTH} height={ACTUAL_HEIGHT}>
                <Blend mode={'multiply'}>
                  <RadialGradient
                    c={centerYellowAnimated}
                    r={yellowAnimatedRadius} // Adjust the radius as needed
                    mode={'clamp'}
                    // colors={['rgba(254, 255, 216, 1)', 'white']}
                    colors={['yellow', 'white']}
                  />
                  <RadialGradient
                    c={centerPurpleAnimated}
                    r={purpleAnimatedRadius}
                    // colors={['rgba(228, 255, 255, 1)', 'white']}
                    colors={['cyan', 'white']}
                  />
                </Blend>
              </Rect>
            </Canvas>
          </View>
          <DonutChart
            backgroundColor="white"
            radius={radius}
            strokeWidth={STROKE_WIDTH}
            percentageComplete={animationState}
            targetPercentage={targetPercentage}
            font={font}
            smallerFont={smallerFont}
          />

          <View
            style={[
              globalStyles.flexRowAlCenterJcSpaceAr,
              { paddingVertical: 30 },
            ]}
          >
            <View style={[globalStyles.flexRow]}>
              <View
                style={{
                  height: 14,
                  width: 14,
                  backgroundColor: '#BCC3D8',
                  borderRadius: 7,
                  marginTop: 7,
                  marginRight: 8,
                }}
              />
              <View style={[globalStyles.flexColAlFlexStartJcCenter]}>
                <View style={[globalStyles.flexRowAlCenter]}>
                  <Text
                    style={[
                      globalStyles.poppinSemiBold20,
                      { color: colors['lightTheme'].textPrimary },
                      globalStyles.pR4,
                    ]}
                  >
                    495
                  </Text>

                  <View style={[globalStyles.flexRowAlCenter]}>
                    <Icon
                      name="arrow-circle-down"
                      type="font-awesome5"
                      color="red"
                      size={15}
                    />
                    <Text
                      style={[
                        globalStyles.poppinRegular10,
                        globalStyles.pL4,
                        { color: 'red' },
                      ]}
                    >
                      4% less
                    </Text>
                  </View>
                </View>
                <Text
                  style={[globalStyles.poppinMedium12, { color: '#758195' }]}
                >
                  Orders Placed
                </Text>
              </View>
            </View>
            <View style={[globalStyles.flexRow]}>
              <View
                style={{
                  height: 14,
                  width: 14,
                  backgroundColor: '#0067FF',
                  borderRadius: 7,
                  marginTop: 7,
                  marginRight: 8,
                }}
              />
              <View style={[globalStyles.flexColAlFlexStartJcCenter]}>
                <View style={[globalStyles.flexRowAlCenter]}>
                  <Text
                    style={[
                      globalStyles.poppinSemiBold20,
                      { color: colors['lightTheme'].textPrimary },
                      globalStyles.pR4,
                    ]}
                  >
                    95
                  </Text>

                  <View style={[globalStyles.flexRowAlCenter]}>
                    <Icon
                      name="arrow-circle-up"
                      type="font-awesome5"
                      color="#2ABB7F"
                      size={15}
                    />
                    <Text
                      style={[
                        globalStyles.poppinRegular10,
                        globalStyles.pL4,
                        { color: '#2ABB7F' },
                      ]}
                    >
                      10% more
                    </Text>
                  </View>
                </View>
                <Text
                  style={[globalStyles.poppinMedium12, { color: '#758195' }]}
                >
                  Orders Invoiced
                </Text>
              </View>
            </View>
          </View>
        </View>

        <View>
          <ChartHeader
            headerText={Strings.ABSOLUTE_ORDER}
            label1={Strings.VALUE}
            label2={Strings.COUNT}
          />
          <BarChart chartData={barChartMockData} />
        </View>
      </Animated.ScrollView>
      <View
        onLayout={(event) => {
          if (headerHeight !== event.nativeEvent.layout.height) {
            setHeaderHeight(event.nativeEvent.layout.height);
          }
        }}
        style={[
          globalStyles.posAbsolute,
          globalStyles.width100,
          {
            backgroundColor: colors['lightTheme'].grey97Opacity,
          },
        ]}
      >
        {/* <AnimatedBlurView
          style={[
            StyleSheet.absoluteFill,
            {
              opacity: forceRender.interpolate({
                inputRange: [0, 10],
                outputRange: [0, 1],
              }),
            },
          ]}
          blurType="light"
          reducedTransparencyFallbackColor="black"
        /> */}
        <HomeScreenHeaderSalesRep
          navigateToFeeds={() => {
            handlePresentModalPress();
          }}
          moveDateAWeekInForward={() => {
            setDateRange((prev) => {
              return {
                endDate: moment(prev.endDate).add(7, 'days').toString(),
                startDate: moment(prev.startDate).add(7, 'days').toString(),
              };
            });
          }}
          moveDateAWeekLater={() => {
            setDateRange((prev) => {
              return {
                endDate: moment(prev.endDate).subtract(7, 'days').toString(),
                startDate: moment(prev.startDate)
                  .subtract(7, 'days')
                  .toString(),
              };
            });
          }}
          dateRange={dateRange}
          openDrawer={() => {
            setOpenDateRange(true);
          }}
        />
      </View>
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
      <FeedsModal
        ref={bottomSheetModalRef}
        entityTypes={[EntityType.Order, EntityType.Claim]}
      />
    </SafeAreaView>
  );
};
