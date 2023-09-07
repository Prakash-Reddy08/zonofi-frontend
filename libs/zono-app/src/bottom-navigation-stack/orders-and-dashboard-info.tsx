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
  getLinkedWorkspaces,
  getPrincipalWorkspaceDetails,
  getSelectedPrincipal,
  getSelectedPrincipalAccount,
  getUserData,
  useAppSelector,
  useGetReturnsMutation,
  useLazyGetLatestOrderQuery,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import _ from 'lodash';
import { ChartConfig } from 'react-native-chart-kit/dist/HelperTypes';
import { globalStyles } from '../styles';

const SAFE_MARGINS = 32;
const WIDTH = Dimensions.get('screen').width - SAFE_MARGINS;
const BUTTON_WIDTH = WIDTH / 2;
interface OrdersAndDashboardInfoProps {
  navigateToOrders: () => void;
  navigateToReturns: () => void;
  navigateToInvoices: () => void;
}

type loggedInUserType = 'principal' | 'distributor' | 'cfa';

export const OrdersAndDashboardInfo: React.FC<OrdersAndDashboardInfoProps> = ({
  navigateToInvoices,
  navigateToOrders,
  navigateToReturns,
}) => {
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const loggedInUserType = getLoggedInUserType();
  const [fetchLatestOrder, fetchLatestOrderResponse] =
    useLazyGetLatestOrderQuery();
  const [fetchLatestReturn, fetchLatestReturnResponse] =
    useGetReturnsMutation();

  const chartConfig: ChartConfig = {
    backgroundGradientFrom: '#ffffff',
    backgroundGradientFromOpacity: 1,
    backgroundGradientTo: '#ffffff',
    backgroundColor: 'transparent',
    backgroundGradientToOpacity: 1,
    fillShadowGradientFrom: '#4481B4',
    fillShadowGradientFromOpacity: 1,
    fillShadowGradientTo: '#93CEFFFC',
    fillShadowGradientToOpacity: 1,
    color: (opacity) => `#1D1D22`,
    strokeWidth: 1, // optional, default 3
    barPercentage: 1.1,
    decimalPlaces: 0,
    useShadowColorFromDataset: false,
    propsForDots: {
      r: '',
    },
    propsForBackgroundLines: {
      stroke: '#DFE0E0',
      strokeDasharray: '',
    },
    propsForVerticalLabels: {
      ...globalStyles.poppinRegular12,
    },
    propsForHorizontalLabels: {
      ...globalStyles.poppinRegular12,
    },
    barRadius: 2,
  };

  const cfaView = loggedInUserType === 'cfa';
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
    console.log(selectedPrincipal, 'SELECTED');
    fetchLatestOrder({
      sellerWorkspaceId: selectedPrincipal.principalWorkspaceId,
      customerId: selectedPrincipal.inviteId,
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
      userType: 'P',
      startDate: moment(dateSelectionRange?.startDate?.toString()).format(
        'YYYY-MM-DD'
      ),
      endDate: moment(dateSelectionRange?.endDate?.toString()).format(
        'YYYY-MM-DD'
      ),
    };
    fetchLatestReturn({
      body: body,
      workSpaceId: selectedPrincipal.principalWorkspaceId,
    });
  }, [selectedPrincipal]);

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
            onLatestPress={navigateToOrders}
          />
          <LatestReturnCard
            isLatest={true}
            item={
              fetchLatestReturnResponse?.data?.returnOrders &&
              fetchLatestReturnResponse?.data?.returnOrders[0]
            }
            onLatestPress={navigateToReturns}
          />
          <LatestInvoiceCard />
        </View>

        <View
          style={{
            width: ACTUAL_WIDTH - 32,
          }}
        >
          <BarChart
            data={data}
            width={screenWidth - 32}
            height={330}
            yAxisLabel=""
            yAxisSuffix="%"
            chartConfig={chartConfig}
            fromZero
            segments={6}
            showBarTops={false}
            style={{
              borderRadius: 8,
              marginTop: 15,
            }}
            showValuesOnTopOfBars
          />
        </View>
      </ScrollCarousel>
    </View>
  );
};

export const getLoggedInUserType = (): loggedInUserType => {
  const userData = useAppSelector(getUserData);
  const linkedWorkSpaces = useAppSelector(getLinkedWorkspaces);

  if (userData.inviteUserType === 'CFA') {
    return 'cfa';
  }

  return _.isEmpty(linkedWorkSpaces) ? 'principal' : 'distributor';
};
