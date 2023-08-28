import { Dimensions, View } from 'react-native';
import { SectionSlider } from './section-slider';

import Carousel from 'react-native-reanimated-carousel';
import { useSharedValue, withSpring } from 'react-native-reanimated';
import React, { useEffect } from 'react';
import { LatestInvoiceCard } from './latest-invoice-card';
import { LatestReturnCard } from './latest-return-card';
import { BarChart } from 'react-native-chart-kit';
import { ScrollCarousel } from '../common';
import { ACTUAL_WIDTH } from '../constants';
import { LatestOrderCard } from './latest-order-card';
import {
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useGetReturnsMutation,
  useLazyGetLatestOrderQuery,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';

const SAFE_MARGINS = 32;
const WIDTH = Dimensions.get('screen').width - SAFE_MARGINS;
const BUTTON_WIDTH = WIDTH / 2;
interface OrdersAndDashboardInfoProps {}

export const OrdersAndDashboardInfo: React.FC<
  OrdersAndDashboardInfoProps
> = () => {
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const cfaView = selectedPrincipal.isCfa;
  const [fetchLatestOrder, fetchLatestOrderResponse] =
    useLazyGetLatestOrderQuery();
  const [fetchLatestReturn, fetchLatestReturnResponse] =
    useGetReturnsMutation();

  // const chartConfig: ChartConfig = {
  //   backgroundGradientFrom: '#000000',
  //   backgroundGradientFromOpacity: 1,
  //   backgroundGradientTo: '#ffffff',
  //   backgroundColor: 'transparent',
  //   backgroundGradientToOpacity: 1,
  //   fillShadowGradientFrom: 'red',
  //   fillShadowGradientFromOpacity: 0,
  //   fillShadowGradientTo: 'blue',
  //   fillShadowGradientToOpacity: 1,
  //   color: (opacity) => `red`,
  //   strokeWidth: 1, // optional, default 3
  //   barPercentage: 0.8,
  //   useShadowColorFromDataset: false,
  //   // propsForDots: {
  //   //   r: '',
  //   // },
  //   // propsForBackgroundLines: {
  //   //   stroke: 'black',
  //   //   strokeDasharray: '',
  //   //   strokeDashoffset: 15,
  //   // },
  // };
  const chartConfig = {
    backgroundGradientFrom: '#1E2923',
    backgroundGradientFromOpacity: 0,
    backgroundGradientTo: '#08130D',
    backgroundGradientToOpacity: 0.5,
    color: (opacity = 1) => `rgba(26, 255, 146, ${opacity})`,
    strokeWidth: 2, // optional, default 3
    barPercentage: 0.5,
    useShadowColorFromDataset: false, // optional
  };
  const screenWidth = Dimensions.get('screen').width;
  const data = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    datasets: [
      {
        data: [23, 18, 22, 19],
      },
    ],
  };
  const x = useSharedValue(0);
  const sliderRef = React.useRef(null);
  const onNextClick = (index: number) => {
    sliderRef?.current?.scrollTo({
      x: ACTUAL_WIDTH * index,
      y: 0,
      animated: true,
    });
  };

  useEffect(() => {
    fetchLatestOrder({
      sellerWorkspaceId:
        selectedPrincipal.sellerId || '3843ba39-b30b-441f-a9b5-dae37e69a8f8',
      customerId:
        selectedPrincipal.inviteId || '63c8a2b7-3f35-4192-98b3-c1dbe5cf72a8',
      workspaceId: '1',
    });

    const dateSelectionRange = {
      startDate: new Date(
        moment()
          .subtract(cfaView ? 30 : 90, 'days')
          .format('YYYY-MM-DD')
      ),
      endDate: new Date(moment().format('YYYY-MM-DD')),
    };

    const body = {
      includeProduct: false,
      includeSummary: true,
      includeImportSources: true,
      includeStatus: true,
      includecfaIds: true,
      pageNo: 1,
      pageSize: 20,
      sortBy: 'date',
      sortDirection: 'DESC',
      customerId: selectedPrincipal.inviteId,
      userType: cfaView ? 'CFA' : selectedPrincipal.type === 'P' ? 'C' : '',
      startDate: moment(dateSelectionRange?.startDate?.toString()).format(
        'YYYY-MM-DD'
      ),
      endDate: moment(dateSelectionRange?.endDate?.toString()).format(
        'YYYY-MM-DD'
      ),
    };
    fetchLatestReturn({
      body: body,
      workSpaceId:
        selectedPrincipal.sellerId || '3843ba39-b30b-441f-a9b5-dae37e69a8f8',
    });
  }, []);

  return (
    <View style={{ marginHorizontal: 16 }}>
      <SectionSlider
        sideEffects={onNextClick}
        sharedValue={x}
        firstSectionText="Track Orders"
        secondSectionText="Dashboards"
        safeMargins={32}
      />

      <ScrollCarousel
        ref={sliderRef}
        onScroll={(index) => {
          if (index === 0) {
            x.value = withSpring(0);
          } else {
            x.value = withSpring(BUTTON_WIDTH);
          }
        }}
      >
        <View style={{ width: ACTUAL_WIDTH - 32 }}>
          <LatestOrderCard
            latestOrderItem={fetchLatestOrderResponse?.data}
            isLatest={true}
            isLoading={fetchLatestOrderResponse?.isLoading}
          />
          <LatestReturnCard
            isLatest={true}
            item={
              fetchLatestReturnResponse?.data?.returnOrders &&
              fetchLatestReturnResponse?.data?.returnOrders[0]
            }
            onPress={() => {}}
          />
          <LatestInvoiceCard />
        </View>

        <View style={{ width: ACTUAL_WIDTH - 32 }}>
          <BarChart
            data={data}
            width={screenWidth - 32}
            height={300}
            yAxisLabel=""
            yAxisSuffix="%"
            chartConfig={chartConfig}
            fromZero
            segments={6}
          />
        </View>
      </ScrollCarousel>
    </View>
  );
};
