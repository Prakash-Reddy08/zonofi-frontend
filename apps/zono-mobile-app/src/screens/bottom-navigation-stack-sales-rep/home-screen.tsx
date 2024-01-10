import { SafeAreaView, ScrollView, View } from 'react-native';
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
} from '@zonofi/zono-app';
import {
  EntityType,
  getBottomTabBarHeight,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import { BottomSheetModal } from '@gorhom/bottom-sheet';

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
  { x: 1, y: 76, label: '76%', fill: colors['lightTheme'].lightGrassGreen },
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

  const orderFulfilmentChartData = [
    { data: orderFulfilmentMockData, label: Strings.FULFILMENT_RATE },
    { data: orderBouncedMockData, label: Strings.BOUNCED_RATE },
  ];

  return (
    <SafeAreaView
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].grey97Opacity },
      ]}
    >
      <Header
        title={Strings.HOME}
        backgroundColor={colors['lightTheme'].white}
        textColor={colors['lightTheme'].charcoal}
        // navigateToFeeds={handlePresentModalPress}
        // isBackNavigation={false}
      />
      <ScrollView
        contentContainerStyle={[
          globalStyles.gap12,
          {
            backgroundColor: colors['lightTheme'].grey97Opacity,
          },
        ]}
      >
        <View>
          {customerdata.map((row) => (
            <View
              style={[
                globalStyles.flexRowAlCenter,
                {
                  backgroundColor: colors['lightTheme'].white,
                },
              ]}
            >
              {row.map((item) => (
                <View style={{ flex: 1 }}>
                  <CustomerSummaryCard
                    isShadow={false}
                    headerText={item.headerText}
                    subText={item.subText}
                    amount={item.amount}
                    subTextColor={colors['lightTheme'].textPrimary}
                    containerStyle={[globalStyles.pH8, globalStyles.gap0]}
                    headerTextStyle={[globalStyles.poppinMedium12]}
                  />
                </View>
              ))}
            </View>
          ))}
        </View>
        <View>
          <ChartHeader
            headerText={Strings.ABSOLUTE_ORDER}
            label1={Strings.VALUE}
            label2={Strings.COUNT}
          />
          <BarChart chartData={barChartMockData} />
        </View>
        <View>
          <ChartHeader headerText={Strings.ORDER_FULFILMENT_RATE} />
          <View
            style={[
              globalStyles.flexRowAlCenterJcCenter,
              globalStyles.gap24,
              { backgroundColor: colors['lightTheme'].white },
            ]}
          >
            {orderFulfilmentChartData.map((chart, index) => (
              <HalfDoughnutChart
                key={index}
                data={chart.data}
                label={chart.label}
              />
            ))}
          </View>
        </View>
        <View style={{ marginBottom: bottomInsets + 10 }}>
          <ChartHeader
            headerText={Strings.RECEIVED_ORDER}
            label1={Strings.VALUE}
            label2={Strings.COUNT}
          />
          <BarChart chartData={barChartMockData} />
        </View>
      </ScrollView>
      <FeedsModal
        ref={bottomSheetModalRef}
        entityTypes={[EntityType.Order, EntityType.Claim]}
      />
    </SafeAreaView>
  );
};
